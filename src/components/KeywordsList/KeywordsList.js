import React, { useState, useEffect } from 'react';
import Keywords from '../Keywords/Keywords.js';
import { useKeywordsContext } from './../../context/KeywordsContext.js';

function KeywordsList() {

  const context = useKeywordsContext();
  const {
    translate,
    collectExportValues,
    registerReset,
  } = context;

  const [keywordList, setKeywords] = useState([]);

  registerReset(() => setKeywords([]));
  collectExportValues('keywords', () => keywordList);

  useEffect(() => context.trigger('resize'), [keywordList]);

  function addKeyword() {
    setKeywords([...keywordList, '']);
  }

  function handleDelete(index) {
    keywordList.splice(index, 1);
    setKeywords([...keywordList]);
  }

  function handleChange(keywordText, index) {
    keywordList[index] = keywordText;
    setKeywords([...keywordList]);
  }

  const textAddKeyword = translate('addKeyword', null);

  return (
    <section className={'h5p-keywords-keywordslist'}>
      <div className={'h5p-keywords-keywordslist-header'}>{translate('headerKeywords')}</div>
      <div className={'h5p-keywords-keywordslist-container'}>
        {keywordList.length === 0 && (
          <div className={'h5p-keywords-no-keywords'}>{translate('noKeywordsAdded')}</div>
        )}
        {keywordList.map((keyword, index) => (
          <Keywords
            key={'k' + index}
            keyword={keyword}
            onDelete={() => handleDelete(index)}
            onChange={(keywordText) => handleChange(keywordText, index)}
            keywordPlaceholder={translate('keywordPlaceholder')}
            ariaDelete={translate('delete')}
            addKeyword={addKeyword}
          />))}
      </div>
      <button
        className={'h5p-keywords-add-keyword'}
        aria-label={`${textAddKeyword}`}
        type={'button'}
        onClick={addKeyword}
      >
        <div>
          <span className={'fa fa-plus'} />
          {textAddKeyword}
        </div>
      </button>
    </section>
  );
}

export default KeywordsList;
