import './App.css';
import { useState } from 'react';

function Header(props) {
  return (
    <header>
      <h1>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            props.onChangeMode();
          }}
        >
          {props.title}
        </a>
      </h1>
      <h2>{props.sub}</h2>
    </header>
  );
}

function Nav(props) {
  const lis = props.topics.map((t) => (
    <li key={t.id}>
      <a
        href={'/read/' + t.id}
        id={t.id}
        onClick={(event) => {
          event.preventDefault();
          props.onChangeMode(event.target.id);
        }}
      >
        {t.title}
      </a>
    </li>
  ));
  return (
    <nav>
      <ol>{lis}</ol>
    </nav>
  );
}

function Article(props) {
  return (
    <article>
      <h2>{props.title}</h2>
      {props.body}
    </article>
  );
}

function Create({ onCreate }) {
  return (
    <article>
      <h2>Create</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const title = event.target.title.value;
          const body = event.target.body.value;
          onCreate(title, body);
        }}
      >
        <p>
          <input type="text" name="title" placeholder="title" required />
        </p>
        <p>
          <textarea name="body" placeholder="body" required></textarea>
        </p>
        <p>
          <input type="submit" value="Create" />
        </p>
      </form>
    </article>
  );
}

function Update({ title: initTitle, body: initBody, onUpdate }) {
  return (
    <article>
      <h2>Update</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const title = event.target.title.value;
          const body = event.target.body.value;
          onUpdate(title, body);
        }}
      >
        <p>
          <input
            type="text"
            name="title"
            defaultValue={initTitle}
            placeholder="title"
            required
          />
        </p>
        <p>
          <textarea
            name="body"
            defaultValue={initBody}
            placeholder="body"
            required
          ></textarea>
        </p>
        <p>
          <input type="submit" value="Save" />
        </p>
      </form>
    </article>
  );
}

function App() {
  const [mode, setMode] = useState('welcome');
  const [id, setId] = useState(null);
  const [nextId, setNextId] = useState(4);

  const [topics, setTopics] = useState([
    { id: 1, title: 'html', body: 'html is...' },
    { id: 2, title: 'css', body: 'css is...' },
    { id: 3, title: 'javascript', body: 'javascript is...' },
  ]);

  const currentTopic = topics.find((t) => t.id === id) || null;

  let content = null;
  if (mode === 'welcome') {
    content = <Article title="Welcome" body="Hello, Web" />;
  } else if (mode === 'read') {
    if (currentTopic) {
      content = (
        <>
          <Article title={currentTopic.title} body={currentTopic.body} />
          <p style={{ marginTop: 12 }}>
            <a
              href="/update"
              onClick={(e) => {
                e.preventDefault();
                setMode('update');
              }}
              style={{ marginRight: 8 }}
            >
              Edit
            </a>
            <a
              href="/delete"
              onClick={(e) => {
                e.preventDefault();
                if (!currentTopic) return;
                const ok = window.confirm('정말 삭제할까요?');
                if (!ok) return;
                setTopics((prev) => prev.filter((t) => t.id !== id));
                setId(null);
                setMode('welcome');
              }}
            >
              Delete
            </a>
          </p>
        </>
      );
    }
  } else if (mode === 'create') {
    content = (
      <Create
        onCreate={(_title, _body) => {
          const newId = nextId;
          const newTopic = { id: newId, title: _title, body: _body };
          setTopics((prev) => [...prev, newTopic]);
          setId(newId);
          setMode('read');
          setNextId((prev) => prev + 1);
        }}
      />
    );
  } else if (mode === 'update') {
    if (currentTopic) {
      content = (
        <Update
          title={currentTopic.title}
          body={currentTopic.body}
          onUpdate={(newTitle, newBody) => {
            setTopics((prev) =>
              prev.map((t) =>
                t.id === id ? { ...t, title: newTitle, body: newBody } : t
              )
            );
            setMode('read');
          }}
        />
      );
    } else {
      setMode('welcome');
    }
  }

  return (
    <div className="App">
      <Header
        title="web"
        sub="web에 대한 진실"
        onChangeMode={() => setMode('welcome')}
      />
      <Nav
        topics={topics}
        onChangeMode={(_id) => {
          setMode('read');
          setId(Number(_id));
        }}
      />

      {content}

      <p style={{ marginTop: 16 }}>
        <a
          href="/create"
          onClick={(event) => {
            event.preventDefault();
            setMode('create');
          }}
        >
          create
        </a>
      </p>
    </div>
  );
}

export default App;
