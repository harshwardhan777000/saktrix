# Saktrix Backend - MongoDB Schema Documentation

## Contact Schema

```javascript
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
});
```

## Service Schema

```javascript
const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String,
});
```

## Portfolio Schema

```javascript
const portfolioSchema = new mongoose.Schema({
  projectName: String,
  image: String,
  category: String,
  description: String,
  liveLink: String,
});
```

## Schema Details

### Contact
- **name**: Required string for the sender's name
- **email**: Required string for the sender's email
- **message**: Required string for the message content
- **date**: Date with default value of current timestamp

### Service
- **title**: String for the service name
- **description**: String for the service description
- **icon**: String for the service icon (could be a URL or icon class)

### Portfolio
- **projectName**: String for the project name
- **image**: String for the project image URL
- **category**: String for project categorization
- **description**: String for project description
- **liveLink**: String for the project live link/URL