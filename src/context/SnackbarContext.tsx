// 'use client';

// import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
// import { Snackbar, Alert, AlertColor, SnackbarOrigin, AlertProps } from '@mui/material';

// type SnackbarOptions = {
//   message: string;
//   severity?: AlertColor;
//   duration?: number;
//   position?: SnackbarOrigin;
//   action?: AlertProps['action'];
// };

// type SnackbarState = {
//   open: boolean;
//   message: string;
//   severity: AlertColor;
//   duration: number;
//   position: SnackbarOrigin;
//   action?: AlertProps['action'];
// };

// type SnackbarContextType = {
//   showSnackbar: (options: SnackbarOptions) => void;
//   closeSnackbar: () => void;
// };

// const SnackbarContext = createContext<SnackbarContextType | null>(null);

// export function SnackbarProvider({ children }: { children: ReactNode }) {
//   const [state, setState] = useState<SnackbarState>({
//     open: false,
//     message: '',
//     severity: 'success',
//     duration: 3000,
//     position: { vertical: 'bottom', horizontal: 'right' },
//   });

//   const showSnackbar = useCallback(
//     ({
//       message,
//       severity = 'success',
//       duration = 3000,
//       position = { vertical: 'bottom', horizontal: 'right' },
//       action,
//     }: SnackbarOptions) => {
//       setState({
//         open: true,
//         message,
//         severity,
//         duration,
//         position,
//         action,
//       });
//     },
//     [],
//   );

//   const closeSnackbar = useCallback(() => {
//     setState((prev) => ({ ...prev, open: false }));
//   }, []);

//   const handleClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
//     if (reason === 'clickaway') return;
//     closeSnackbar();
//   };

//   const value = useMemo(
//     () => ({
//       showSnackbar,
//       closeSnackbar,
//     }),
//     [showSnackbar, closeSnackbar],
//   );

//   return (
//     <SnackbarContext.Provider value={value}>
//       {children}

//       <Snackbar
//         open={state.open}
//         autoHideDuration={state.duration}
//         onClose={handleClose}
//         anchorOrigin={state.position}
//       >
//         <Alert
//           onClose={handleClose}
//           severity={state.severity}
//           variant="filled"
//           sx={{ width: '100%' }}
//           action={state.action}
//         >
//           {state.message}
//         </Alert>
//       </Snackbar>
//     </SnackbarContext.Provider>
//   );
// }

// export const useSnackbar = () => {
//   const context = useContext(SnackbarContext);
//   if (!context) {
//     throw new Error('useSnackbar must be used within SnackbarProvider');
//   }
//   return context;
// };
