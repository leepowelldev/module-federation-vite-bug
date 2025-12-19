import { ErrorBoundary } from "react-error-boundary";
import { lazy, Suspense, type ComponentType } from "react";
import { loadRemote } from "@module-federation/enhanced/runtime";

const Remote = lazy(
  () =>
    // FAILURE
    loadRemote<{ default: ComponentType<unknown> }>("remote/app") as Promise<{
      default: ComponentType;
    }>,

  // SUCCESS
  // import("remote/app") as Promise<{
  //   default: ComponentType;
  // }>,
);

function App() {
  return (
    <>
      <div>Host app</div>
      <ErrorBoundary fallback={<div>Error</div>}>
        <Suspense fallback={<div>Loading Remote App...</div>}>
          <Remote />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;
