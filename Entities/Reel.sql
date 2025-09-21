{
  "name": "Reel",
  "type": "object",
  "properties": {
    "platform": {
      "type": "string",
      "enum": [
        "instagram",
        "tiktok"
      ],
      "description": "Platform where the content was posted"
    },
    "title": {
      "type": "string",
      "description": "Title or caption of the reel/tiktok"
    },
    "creator": {
      "type": "string",
      "description": "Content creator username"
    },
    "current_likes": {
      "type": "number",
      "description": "Current number of likes"
    },
    "initial_likes": {
      "type": "number",
      "description": "Likes when first added to platform"
    },
    "current_price": {
      "type": "number",
      "description": "Current trading price in tokens"
    },
    "initial_price": {
      "type": "number",
      "description": "Initial trading price when listed"
    },
    "thumbnail_url": {
      "type": "string",
      "description": "URL to thumbnail image"
    },
    "content_url": {
      "type": "string",
      "description": "URL to the actual content"
    },
    "category": {
      "type": "string",
      "enum": [
        "dance",
        "comedy",
        "education",
        "lifestyle",
        "music",
        "sports",
        "food",
        "travel",
        "tech",
        "other"
      ],
      "description": "Content category"
    },
    "is_active": {
      "type": "boolean",
      "default": true,
      "description": "Whether this content is actively tradeable"
    }
  },
  "required": [
    "platform",
    "title",
    "creator",
    "current_likes",
    "current_price"
  ]
}