const embedsAuthor = {
    name: "Lucia (@lucialatte_)",
    iconURL: "https://cdn.discordapp.com/avatars/1128939520763633714/0e2f202fc2bdc86a736dfe53988dbdaf?size=256",
}

const embedsFooter = {
    iconURL: "https://lucian.solutions/assets/ls-logo.jpg",
    text: "Lucian Solutions",
}

class Embeds {
    constructor() {
        this.author = embedsAuthor;
        this.footer = embedsFooter;
    }

    getEmbedsAuthor() {
        return this.author;
    }

    getEmbedsFooter() {
        return this.footer;
    }
}

module.exports = {
    Embeds,
}