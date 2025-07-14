import { Card } from 'antd';
import { Zone } from '../model/types';
import React from 'react';
import styled from 'styled-components';

export const ZoneCard: React.FC<{
  zone: Zone;
  $isFullWidth?: boolean;
}> = ({ zone, $isFullWidth }) => {
  return (
    <CardAnt
      $isFullWidth={$isFullWidth}
      cover={<img src={zone.imageUrl} alt={zone.name} />}
      hoverable
    />
  );
};

const CardAnt = styled(Card)<{ $isFullWidth?: boolean }>`
  border: none;
  overflow: hidden;
  border-radius: 20px;
  height: 100%;
  width: 100%;
  padding: 0;
  background-color: black;

  /* ${({ $isFullWidth }) => $isFullWidth && `grid-column: span 2;`} */

  .ant-card-cover {
    height: 100%;
    margin: 0;
    padding: 0;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .ant-card-body {
    display: none;
    padding: 0 !important;
  }

  &:hover {
    transform: translateY(-5px);
    transition: transform 0.3s ease;
  }
`;
