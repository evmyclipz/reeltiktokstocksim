{
  "name": "Trade",
  "type": "object",
  "properties": {
    "user_id": {
      "type": "string",
      "description": "ID of the user who made the trade"
    },
    "reel_id": {
      "type": "string",
      "description": "ID of the reel being traded"
    },
    "trade_type": {
      "type": "string",
      "enum": [
        "buy",
        "sell"
      ],
      "description": "Whether user is betting on increase (buy) or decrease (sell)"
    },
    "position_size": {
      "type": "number",
      "description": "Number of shares/tokens invested"
    },
    "entry_price": {
      "type": "number",
      "description": "Price when trade was opened"
    },
    "current_price": {
      "type": "number",
      "description": "Current price of the reel"
    },
    "profit_loss": {
      "type": "number",
      "default": 0,
      "description": "Current profit or loss on this trade"
    },
    "is_open": {
      "type": "boolean",
      "default": true,
      "description": "Whether this trade position is still open"
    },
    "exit_price": {
      "type": "number",
      "description": "Price when trade was closed (if closed)"
    }
  },
  "required": [
    "user_id",
    "reel_id",
    "trade_type",
    "position_size",
    "entry_price"
  ]
}