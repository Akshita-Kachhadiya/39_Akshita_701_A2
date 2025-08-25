import React, { useEffect, useState } from 'react';
import News_item from './News_item';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component'


const News = (props) => {

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)



  const updatenews = async () => {
    props.setProgress(10)
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true)
    let data = await fetch(url);
    props.setProgress(30)
    let parsed_Data = await data.json();
    props.setProgress(70)
    console.log(parsed_Data);
    setArticles(parsed_Data.articles);
    // setPage(props.page)
    setTotalResults(parsed_Data.totalResults)
    setLoading(false)
    props.setProgress(100)
  }

  useEffect(() => {
      document.title = `NewsMonkey-${props.category}`
      updatenews()
  }, [])

  const handlePrevClick = async () => {
    updatenews()
    setPage(page-1)
  }

  const handleNextClick = async () => {
    updatenews()
    setPage(page+1)
  }

  const fetch_more_data = async () => {

    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pageSize=${props.pageSize}`;
    let data = await fetch(url);
    let parsed_Data = await data.json();
    console.log(parsed_Data);
    setArticles(articles.concat(parsed_Data.articles))
    setTotalResults(parsed_Data.totalResults)
    setPage(page + 1)
    // setLoading(false)
  }

    return (
      <>
        <h1 className="text-center py-4" style={{marginTop:'90px'}}>NewsMonkey - Top Headlines {props.category} category</h1>
        {loading && <Spinner />}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetch_more_data}
          hasMore={articles.length < totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {!loading && articles.map((element) => {
                return (
                  <div className="col-md-3" key={element.url + element.publishedAt + Math.random()}>
                    <News_item
                      title={element.title ? element.title : ""}
                      description={element.description ? element.description : ""}
                      imgurl={element.urlToImage}
                      newsurl={element.url}
                      author={element.author ? element.author : "Unknown"}
                      publishedAt={element.publishedAt ? element.publishedAt : "Unknown"}
                      source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>

        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between my-4">
          <button type='button' disabled={this.state.page <= 1} className="btn btn-dark" onClick={this.handlePrevClick}>
            &larr; Previousx
          </button>
          <button type='button' disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / props.pageSize)} className="btn btn-dark" onClick={this.handleNextClick}>
            Next &rarr;
          </button>
        </div> */}
      </>
    );
  }



News.defaultProps = {
  pageSize: 8,
  country: "us",
  category: "general"
}

News.propTypes = {
  pageSize: PropTypes.number.isRequired,
  country: PropTypes.string,
  category: PropTypes.string
}

export default News