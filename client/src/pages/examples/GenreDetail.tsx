import GenreDetail from '../GenreDetail';
import { Router, Route } from 'wouter';

export default function GenreDetailExample() {
  return (
    <Router base="/genre">
      <Route path="/heavy" component={GenreDetail} />
    </Router>
  );
}
