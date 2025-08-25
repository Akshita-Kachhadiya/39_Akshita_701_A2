import React, { Component } from 'react'

const News_item  = (props) => {
        let { title, description, imgurl, newsurl, author, publishedAt, source } = props;
        return (

            <div className="card">

                <div style={{display:'flex',justifyContent:'end',right:'0',position:'absolute'}}>
                    <span className="badge rounded-pill bg-danger">
                        {source}
                    </span>
                </div>

                <img
                    src={imgurl ? imgurl : "https://static.feber.se/article_images/62/41/51/624151.jpg"}
                    className="card-img-top"
                    alt="News"
                    onError={(e) => {
                        e.target.onerror = null; // prevent infinite loop
                        e.target.src = "https://static.feber.se/article_images/62/41/51/624151.jpg";
                    }}
                />

                <div className="card-body">
                    <h5 className="card-title">{title?.slice(0, 40) || "No Title"}...</h5>
                    <p className="card-text">{description?.slice(0, 80) || "No description"}...</p>
                    <a href={newsurl} className="btn btn-dark">Read More</a>
                </div>
                <p className="card-text text-center py-4"><small className="text-body-secondary">By {author} On {new Date(publishedAt).toGMTString()}</small></p>
            </div>

        )
    }

export default News_item
