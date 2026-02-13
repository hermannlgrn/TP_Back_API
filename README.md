# Voici mon API article avec des DAO :

## Dépendances a installé avant de lancer :
```
npm install express sequelize mysql2
```

```
npm install uuid
```
```
npm install winston
```
```
npm install mongoose
```

### Dans src/routes, il y a toutes les routes : 
- get "/articles" pour avoir la liste des articles
- post "/article-update" pour créer un article ou modifier un article existant
- delete "/article/:uid" pour supprimer un article
- get "/article/:uid" pour obtenir un seul article en particulier

### Pour les Data Access Object (DAO), il y a :
- Mongoose pour MongoDB
- Sequelize pour MySQL
- Mock (en production)

### Dans src/services, il y a un fichier qui test :
- getAll()