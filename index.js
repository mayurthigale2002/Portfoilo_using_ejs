const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.render('home.ejs');
}   );

app.get('/about', (req, res) => {
    res.render('about.ejs');
});

app.get('/contact', (req, res) => {
    res.render('contact.ejs');
});

app.get('/project', (req, res) => {
    res.render('project.ejs');
});

app.get('/skills', (req, res) => {
    const object = {
        skill1: 'HTML',
        skill2: 'CSS',
        skill3: 'JavaScript',
        skill4: 'Node.js',
        skill5: 'Express.js',
        skill6: 'MongoDB',
        skill7: 'React',
        skill8: 'Git',
        skill9: 'GitHub',
        skill10: 'Bootstrap',
    }

    const result = Object.keys(object).map(key => {
        return object[key];
    } );
    res.render('skills.ejs', {skills: object});



});

app.use((req, res) => {
    res.render('404.ejs');
} );

const PORT = 3000
const HOST = '127.0.0.1'

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});