module.exports = {
    connect_sequelize : () => {
        // Se connecter à la base

        const sequelize = require('./database');

        // Charger le modèle AVANT authenticate
        const Article = require('./article-model');

        sequelize.authenticate()
            .then(() => {
                // Log
                console.log('Connexion MySQL OK')
                // DEV MODE - tester qu'il creer les tables pour nous
                return sequelize.sync()
            })
            .then(() => {
                console.log('Tables synchronisées')
                // Créer des données de test
                return Article.count()
            })
            .then(count => {
                if (count === 0) {
                    console.log('Création des articles de test...')
                    return Article.bulkCreate([
                        {
                            uid: "1",
                            title: "Valorant",
                            desc: "Valorant",
                            author: "Riot Games"
                        },
                        {
                            uid: "2",
                            title: "CS2",
                            desc: "Counter-Strike 2",
                            author: "Valve"
                        }
                    ])
                }
            })
            .then(() => console.log('Base de données prête'))
            .catch(err => console.error('Erreur MySQL', err))
    }
}