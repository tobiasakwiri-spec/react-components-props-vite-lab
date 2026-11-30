import PropTypes from "prop-types";

function Article ({ title, date = 'January 1, 1970', preview, minutes }) {
    return(
        <article> 
            <h3>{title}</h3>
            <small>{date}.  {minutes} min read</small>
            <p>{preview}</p>
        </article>
    );
}

Article.propTypes = {
    title: PropTypes.string.isRequired,
    date: PropTypes.string,
    preview: PropTypes.string.isRequired,
    minutes: PropTypes.number,
};

export default Article;