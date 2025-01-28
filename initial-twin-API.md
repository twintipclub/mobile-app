# API Docs

## Endpoint V1

https://twintip.webcom-sites.ch/api/v1/

## Login with phone number

It takes an existing or creates a new user with the phone number.

### Request

POST /auth/otp

```json
{
  "phone": "+1234567890"
}
```

### Response (Json)

```json
{
  "data": {
    "otp": 1234
  }
}
```

## Verify OTP

It verifies the OTP sent to the phone number.

### Request

POST /auth/otp

```json
{
  "phone": "+1234567890",
  "otp": 1234
}
```

### Response (Json)

```json
{
  "data": {
    "type": "user",
    "id": 107,
    "token": "4|PWB58DwjCTfQPwDMehaca0Prkr46GatFGyPkT5j080102517",
    "attributes": {
      "phoneNumber": "+1234567890",
      "email": "your@email.com"
    }
  },
  "relationships": {
    "profile": {
      "data": {
        "type": "profile",
        "id": 639
      }
    }
  }
}
```

## Update Profile

It updates the user profile.

### Request

PATCH /profile/{profileId}

```json
{
  "data": {
    "attributes": {
      "firstname": "John",
      "lastname": "Doe",
      "email": null,
      "phone": "+1234567890",
      "birthdate": null,
      "nationality": "CH",
      "district": "Bern",
      "city": "Bern",
      "address": "Staats"
    }
  }
}
```

### Response (Json)

```json

    "data": {
        "type": "profile",
        "id": 639,
        "attributes": {
            "firstname": "John",
            "lastname": "Doe",
            "email": null,
            "phoneNumber": "+1234567890",
            "birthdate": null,
            "nationality": "CH",
            "district": "Bern",
            "city": "Bern",
            "address": "Staats"
        }
    },
    "relationships": {
        "user": {
            "data": {
                "type": "user",
                "id": 107,
                "attributes": {
                    "phoneNumber": "+1234567890",
                    "email": "your@email.com"
                }
            }
        }
    }
}
```

## Create a child as a parent (athlete)

It creates a child (athelte) for the logged in user (parent)

### Request

POST /children

```json
{
  "data": {
    "attributes": {
      "gender": "Female",
      "firstname": "Anna",
      "lastname": "Doe",
      "spokenLanguages": "en,de",
      "school": "Schoolname"
    }
  }
}
```

### Response (Json)

```json
{
  "data": {
    "type": "profile",
    "id": 642,
    "attributes": {
      "gender": "Female",
      "firstname": "Anna",
      "lastname": "Doe",
      "spokenLanguages": "en,de",
      "school": "Schoolname"
    }
  },
  "relationships": {
    "parent": {
      "data": {
        "type": "profile",
        "id": 639,
        "attributes": {
          "firstname": "John",
          "lastname": "Doe",
          "phoneNumber": "+1234567890",
          "email": null
        }
      }
    }
  }
}
```
