// error boundary

// Component --> Made class Components
// ErrorInfo --> A type to more info about Error like destinition.
import { Component, type ErrorInfo } from "react";

// Props type ( children mean everything in the Error Boundary )
type Props = {
  children: React.ReactNode;
}

// Error type
// has Error --> site have Error or not --> return a boolean
// error --> error details 
// countdown --> countdown timer
type State = {
  hasError: boolean;
  error: Error | null;
  countdown: number;
}

// create ErrorBoundary class extend from component 
// Props mean this class has prop type
// State mean this state has state type
class ErrorBoundary extends Component<Props, State> {

  // two private variable
  // reloadTimer --> Timer to return to the main page
  // countdownTimer --> count down timer
  private reloadTimer: ReturnType<typeof setTimeout> | null = null;
  private countdownTimer: ReturnType<typeof setInterval> | null = null;

  // create constructor when class create
  constructor(props: Props) {
    // super --> Inheritance 
    super(props);
    this.state = { hasError: false, error: null, countdown: 30 };
  }

  // hasError : true --> enter to error state
  // count down : 10s --> start timer from 10
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, countdown: 30 };
  }

  // when Error so log and start count down timer
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`ErrorBoundary caught an error: ${error} ${errorInfo}`)
    // for debug

    this.countdownTimer = setInterval(() => {
      this.setState((prevState) => {
        if (prevState.countdown <= 1) {
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer)
          }

          return { countdown: 0 }
        }
        return { countdown: prevState.countdown - 1 }
      });
    }, 1000);

    this.reloadTimer = setTimeout(() => {
      window.location.href = "/"
    }, 30000);
    // redirect if 10 second over
  }

  componentWillUnmount() {
    if (this.reloadTimer) {
      clearTimeout(this.reloadTimer);
    }

    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
    }
    // remove timer 
  }

  // what display on page
  render() {
    if (this.state.hasError) {
      return <div className="flex justify-center items-center text-center h-screen flex-col text-red-600 absolute w-[100%]">
        <h1 className="text-2xl">
          {this.state.error?.name}
        </h1>
        <p>
          {this.state.error?.message}
        </p>
        <p>
          شما پس از {this.state.countdown} ثانیه به صورت خودکار به صفحه اصلی بازمی‌گردید
        </p>
      </div>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;