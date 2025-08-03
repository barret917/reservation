import React, { useEffect, useState } from 'react';
import { getZones } from '../api/getZone';
import { ZoneCard } from './ZoneCard';
import { Link, useNavigate } from 'react-router-dom';
import { Zone } from '../model/types';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';

export const ZoneList: React.FC = () => {
  
  const { data, isLoading } = useQuery({
    queryKey: ['zones'],
    queryFn: getZones,
  });

  return (
    <Grid>
      {isLoading ? (
        <div>Загрузка...</div>
      ) : (
        data?.map((zone:any, index:any) => (
          <Link key={zone.id} to={`/booking/${zone.id}`}>
            <ZoneCard zone={zone} $isFullWidth={index % 3 === 2} />
          </Link>
        ))
      )}
    </Grid>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 300px);
  grid-auto-rows: 300px;
  gap: 20px;
  justify-content: center;
  margin-top: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin: 0 10px;
  }
`;
