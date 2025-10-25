/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/counturbin3.json`.
 */
export type Counturbin3 = {
  "address": "4wnU5LvtaafkzV9MxbaEufchQae7ds1RUyKZBGiGsB8G",
  "metadata": {
    "name": "counturbin3",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "initializeScorecard",
      "discriminator": [
        34,
        246,
        135,
        91,
        83,
        129,
        141,
        154
      ],
      "accounts": [
        {
          "name": "sponsor",
          "docs": [
            "The sponsor wallet that pays for account creation and authorizes"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "player"
        },
        {
          "name": "scorecard",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  99,
                  111,
                  114,
                  101,
                  99,
                  97,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "player"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "recordWin",
      "discriminator": [
        247,
        21,
        201,
        169,
        86,
        250,
        60,
        84
      ],
      "accounts": [
        {
          "name": "sponsor",
          "writable": true,
          "signer": true
        },
        {
          "name": "player"
        },
        {
          "name": "scorecard",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  99,
                  111,
                  114,
                  101,
                  99,
                  97,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "player"
              }
            ]
          }
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "scorecard",
      "discriminator": [
        168,
        205,
        6,
        163,
        21,
        37,
        32,
        233
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "invalidPlayer",
      "msg": "Player pubkey doesn't match scorecard"
    }
  ],
  "types": [
    {
      "name": "scorecard",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "player",
            "type": "pubkey"
          },
          {
            "name": "wins",
            "type": "u64"
          }
        ]
      }
    }
  ]
};
