window.__ModuleLoader__.load({
  id: '@local/memosphere',
  factory(require) {
    const React = require('react');
    const {
      useState, useEffect, useMemo, useRef, useCallback, useLayoutEffect,
    } = React;
    const h = React.createElement;

    // ---------------------------------------------------------------------
    // MemoSphere · a four-dimensional travel atelier
    // Self-contained WebGL-free 3D diorama renderer + editorial travel UI.
    // ---------------------------------------------------------------------
