import { DynamoDBClient, DeleteItemCommand, GetItemCommand, PutItemCommand, QueryCommand, UpdateItemCommand } from '@aws-sdk/client-dynamodb'
import { S3Client, DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'

export function openAwsStore(table, bucket) {
  const dynamo = new DynamoDBClient({})
  const storage = new S3Client({})
  const text = (value) => ({ S: value })
  const number = (value) => ({ N: String(value) })
  const keyOf = (key) => ({ key: text(key) })
  const conditions = ['ConditionalCheckFailedException']

  return {
    async get(key) {
      const { Item } = await dynamo.send(new GetItemCommand({ TableName: table, Key: keyOf(key), ConsistentRead: true }))
      if (!Item?.value || (Item.expires && Number(Item.expires.N) <= Date.now() / 1000)) return null
      return JSON.parse(Item.value.S)
    },
    async list(key, index = 'scope') {
      const items = []
      let next
      do {
        const result = await dynamo.send(new QueryCommand({
          TableName: table, IndexName: index,
          KeyConditionExpression: '#index = :index', ExpressionAttributeNames: { '#index': index },
          ExpressionAttributeValues: { ':index': text(key) }, ExclusiveStartKey: next,
        }))
        items.push(...(result.Items ?? []).map((item) => JSON.parse(item.value.S)))
        next = result.LastEvaluatedKey
      } while (next)
      return items
    },
    async create(key, value, { scope, secondary, expires } = {}) {
      const item = { ...keyOf(key), value: text(JSON.stringify(value)) }
      if (scope) item.scope = text(scope)
      if (secondary) item.secondary = text(secondary)
      if (expires) item.expires = number(expires)
      try {
        await dynamo.send(new PutItemCommand({ TableName: table, Item: item, ConditionExpression: 'attribute_not_exists(#key)', ExpressionAttributeNames: { '#key': 'key' } }))
        return true
      } catch (error) {
        if (conditions.includes(error.name)) return false
        throw error
      }
    },
    async update(key, value) {
      try {
        await dynamo.send(new UpdateItemCommand({
          TableName: table, Key: keyOf(key), ConditionExpression: 'attribute_exists(#key)', UpdateExpression: 'SET #value = :value',
          ExpressionAttributeNames: { '#key': 'key', '#value': 'value' }, ExpressionAttributeValues: { ':value': text(JSON.stringify(value)) },
        }))
        return true
      } catch (error) {
        if (conditions.includes(error.name)) return false
        throw error
      }
    },
    async remove(key) { await dynamo.send(new DeleteItemCommand({ TableName: table, Key: keyOf(key) })) },
    async bump(key, expires) {
      const { Attributes } = await dynamo.send(new UpdateItemCommand({
        TableName: table, Key: keyOf(key), UpdateExpression: 'SET expires = :expires ADD #count :one',
        ExpressionAttributeNames: { '#count': 'count' }, ExpressionAttributeValues: { ':expires': number(expires), ':one': number(1) },
        ReturnValues: 'UPDATED_NEW',
      }))
      return Number(Attributes.count.N)
    },
    async putFile(key, bytes) {
      await storage.send(new PutObjectCommand({
        Bucket: bucket, Key: 'cv/' + key, Body: bytes, ContentType: 'application/pdf', ServerSideEncryption: 'AES256',
      }))
    },
    async getFile(key) {
      const file = await storage.send(new GetObjectCommand({ Bucket: bucket, Key: 'cv/' + key }))
      return { bytes: await file.Body.transformToByteArray(), size: file.ContentLength }
    },
    async removeFile(key) { await storage.send(new DeleteObjectCommand({ Bucket: bucket, Key: 'cv/' + key })) },
  }
}
