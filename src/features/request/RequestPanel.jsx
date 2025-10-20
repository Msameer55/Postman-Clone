import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setMethod, setUrl, setBody, setHeaders,
  setResponse, setStatus, setActiveTab
} from './requestSlice';

const RequestPanel = () => {
  const dispatch = useDispatch();
  const { method, url, body, headers, response, status, activeTab } = useSelector((state) => state.request);

  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [headerKey, setHeaderKey] = useState('');
  const [headerValue, setHeaderValue] = useState('');

  // handle send request
  const handleSend = async () => {
    if (!url) return alert('Please enter a URL');

    try {
      const options = { method, headers: { ...headers } };

      if (method === 'POST') {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
      }

      const res = await fetch(url, options);
      const data = await res.json();

      dispatch(setResponse(data));
      dispatch(setStatus(res.status));
    } catch (error) {
      dispatch(setResponse({ error: error.message }));
      dispatch(setStatus('Error'));
    }
  };

  // add body key-value
  const handleAddKeyValue = () => {
    if (key && value) {
      dispatch(setBody({ ...body, [key]: value }));
      setKey('');
      setValue('');
    }
  };

  // add header key-value
  const handleAddHeader = () => {
    if (headerKey && headerValue) {
      dispatch(setHeaders({ ...headers, [headerKey]: headerValue }));
      setHeaderKey('');
      setHeaderValue('');
    }
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-2xl max-w-3xl mx-auto flex justify-center  flex-col shadow-xl space-y-6">
      <h2 className="text-2xl font-bold text-center">Postman Clone</h2>

      {/* Method + URL */}
      <div className="flex gap-3">
        <select
          value={method}
          onChange={(e) => dispatch(setMethod(e.target.value))}
          className="bg-gray-800 border border-gray-700 p-2 rounded-lg"
        >
          <option>GET</option>
          <option>POST</option>
        </select>

        <input
          type="text"
          placeholder="Enter request URL..."
          value={url}
          onChange={(e) => dispatch(setUrl(e.target.value))}
          className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded-lg"
        />

        <button
          onClick={handleSend}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
        >
          Send
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          className={`px-4 py-2 rounded-t-lg ${activeTab === 'body' ? 'bg-gray-700' : 'bg-gray-800 hover:bg-gray-700'}`}
          onClick={() => dispatch(setActiveTab('body'))}
        >
          Body
        </button>
        <button
          className={`px-4 py-2 rounded-t-lg ${activeTab === 'headers' ? 'bg-gray-700' : 'bg-gray-800 hover:bg-gray-700'}`}
          onClick={() => dispatch(setActiveTab('headers'))}
        >
          Headers
        </button>
      </div>

      {/* BODY TAB */}
      {activeTab === 'body' && method === 'POST' && (
        <div className="bg-gray-800 p-4 rounded-lg space-y-3">
          <h3 className="font-semibold text-lg">Body (JSON)</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-lg"
            />
            <input
              type="text"
              placeholder="Value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-lg"
            />
            <button
              onClick={handleAddKeyValue}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Add
            </button>
          </div>
          <pre className="bg-gray-900 p-3 rounded-lg text-sm">
            {JSON.stringify(body, null, 2)}
          </pre>
        </div>
      )}

      {/* HEADERS TAB */}
      {activeTab === 'headers' && (
        <div className="bg-gray-800 p-4 rounded-lg space-y-3">
          <h3 className="font-semibold text-lg">Headers</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Header Key"
              value={headerKey}
              onChange={(e) => setHeaderKey(e.target.value)}
              className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-lg"
            />
            <input
              type="text"
              placeholder="Header Value"
              value={headerValue}
              onChange={(e) => setHeaderValue(e.target.value)}
              className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-lg"
            />
            <button
              onClick={handleAddHeader}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Add
            </button>
          </div>
          <pre className="bg-gray-900 p-3 rounded-lg text-sm">
            {JSON.stringify(headers, null, 2)}
          </pre>
        </div>
      )}

      {/* Response Section */}
      <div className="bg-gray-800 p-4 rounded-lg space-y-2">
        <h3 className="font-semibold text-lg">Response</h3>
        <p>Status: <span className="text-green-400">{status}</span></p>
        <pre className="bg-gray-900 p-3 rounded-lg text-sm overflow-auto">
          {response ? JSON.stringify(response, null, 2) : 'No response yet'}
        </pre>
      </div>
    </div>
  );
};

export default RequestPanel;
