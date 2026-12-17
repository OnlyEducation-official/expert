import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Box } from '@mui/material';

export default function ScrollDialog({
    isPopularPlan,
    children,
}: {
    isPopularPlan: boolean;
    children: React.ReactNode;
}) {
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const descriptionElementRef = React.useRef<HTMLElement>(null);
    React.useEffect(() => {
        if (open) {
            const { current: descriptionElement } = descriptionElementRef;
            if (descriptionElement !== null) {
                descriptionElement.focus();
            }
        }
    }, [open]);

    return (
        <>
            <Button
                onClick={handleClickOpen()}
                sx={{
                    bgcolor: isPopularPlan ? '#E59A27' : 'primary.main',
                    color: isPopularPlan ? 'primary.main' : 'common.white',
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 3.6,
                    py: 1.15,
                    borderRadius: 1.6,
                    // give some box shadow
                    boxShadow: 'rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px',
                    '&:hover': {
                        bgcolor: isPopularPlan ? '#fff' : '#161616D9',
                        boxShadow: 'none',
                    },
                }}
            >
                View Details
            </Button>
            {/* <Button onClick={handleClickOpen()}>scroll=paper</Button> */}
            <Dialog
                open={open}
                onClose={handleClose}
                maxWidth="lg"
                scroll="paper"
                aria-labelledby="scroll-dialog-title"
                aria-describedby="scroll-dialog-description"


                sx={{
                    '& .MuiDialog-container': {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    },
                    '& .MuiDialog-paper': {
                        maxHeight: 600,
                        m: 0, // remove default margin that pushes dialog down
                    },
                }}
            >
                <DialogTitle id="scroll-dialog-title">Subscribe</DialogTitle>
                <DialogContent dividers>
                    {/* <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
            {[...new Array(50)]
              .map(
                () => `Cras mattis consectetur purus sit amet fermentum. 
Cras justo odio, dapibus ac facilisis in, egestas eget quam.
Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`,
              )
              .join('\n')}
          </DialogContentText> */}
                    <Box sx={{ bgcolor: 'grey.200' }}>{children}</Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleClose}>Subscribe</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
