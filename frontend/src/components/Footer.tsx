// src/components/Footer.tsx
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Box, Collapse, Container, Divider, Link, Typography } from '@mui/material';
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const legalLinks = [
  { to: '/aszf', label: 'ÁSZF' },
  { to: '/adatvedelem', label: 'Adatkezelés (GDPR)' },
  { to: '/elallas', label: 'Elállási nyilatkozat' },
  { to: '/impresszum', label: 'Impresszum' },
];

export const Footer = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Ellenőrizzük, hogy épp valamelyik jogi oldalon jár-e a felhasználó
  const isLegalPageActive = legalLinks.some((link) => location.pathname === link.to);

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 1.5, md: 3 },
        px: 2,
        mt: 'auto',
        bgcolor: '#121417',
        color: 'grey.300',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Container maxWidth="lg">
        {/* Felső kompakt sor */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {/* Márka + rövid szöveg (mobilon csak a márka, gépen a leírás is) */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="subtitle2" sx={{ color: 'common.white', fontWeight: 800 }}>
              MOTO
              <Box component="span" sx={{ color: 'secondary.main' }}>
                PARTS
              </Box>
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: { xs: 'none', md: 'inline' },
                color: 'grey.400',
              }}
            >
              • Gyári és utángyártott kopóalkatrészek (MPL, GLS, Foxpost)
            </Typography>
          </Box>

          {/* MOBIL LENYITÓ GOMB */}
          <Box
            component="button"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              alignItems: 'center',
              gap: 0.5,
              bgcolor: isLegalPageActive ? 'rgba(255, 87, 34, 0.14)' : 'rgba(255, 255, 255, 0.06)',
              color: isLegalPageActive ? 'secondary.main' : 'grey.300',
              border: '1px solid',
              borderColor: isLegalPageActive
                ? 'rgba(255, 87, 34, 0.4)'
                : 'rgba(255, 255, 255, 0.1)',
              borderRadius: 1.5,
              px: 1.25,
              py: 0.6,
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Jogi infók
            <KeyboardArrowDownIcon
              sx={{
                fontSize: 16,
                transition: 'transform 0.2s',
                transform: mobileOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </Box>

          {/* ASZTALI JOGI LINKEK (md felett mindig látszanak) */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            {legalLinks.map((item) => (
              <Link
                key={item.to}
                component={NavLink}
                to={item.to}
                underline="none"
                variant="caption"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  px: 1.25,
                  py: 0.5,
                  borderRadius: 1.5,
                  color: 'grey.400',
                  fontWeight: 500,
                  transition: 'all 0.2s',
                  '&:hover': {
                    color: 'common.white',
                    bgcolor: 'rgba(255, 255, 255, 0.06)',
                  },
                  '&.active': {
                    color: 'secondary.main',
                    bgcolor: 'rgba(255, 87, 34, 0.14)',
                    fontWeight: 700,
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Box>

        {/* MOBIL LENYÍLÓ PANEL (alapból zárva, így 0 px helyet foglal) */}
        <Collapse in={mobileOpen} sx={{ display: { md: 'none' } }}>
          <Divider sx={{ my: 1.5, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 1,
              pb: 0.5,
            }}
          >
            {legalLinks.map((item) => (
              <Link
                key={item.to}
                component={NavLink}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                underline="none"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  py: 0.9,
                  px: 1,
                  borderRadius: 1.5,
                  fontSize: '0.75rem',
                  color: 'grey.300',
                  bgcolor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  '&.active': {
                    color: 'secondary.main',
                    bgcolor: 'rgba(255, 87, 34, 0.14)',
                    borderColor: 'rgba(255, 87, 34, 0.45)',
                    fontWeight: 700,
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Collapse>
      </Container>
    </Box>
  );
};
