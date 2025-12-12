// Refactored DogHouseBuilder.jsx

import React, { useState } from 'react';
import { HouseDesign } from './components/HouseDesign';
import { MaterialSelector } from './components/MaterialSelector';
import { SizeInput } from './components/SizeInput';
import { ConfirmationModal } from './components/ConfirmationModal';
import { useDogHouseBuilder } from './hooks/useDogHouseBuilder';

const DogHouseBuilder = () => {
  const { design, setDesign, material, setMaterial, size, setSize, isModalOpen, openModal, closeModal } = useDogHouseBuilder();

  return (
    <div>
      <HouseDesign design={design} onChange={setDesign} />
      <MaterialSelector material={material} onChange={setMaterial} />
      <SizeInput size={size} onChange={setSize} />
      <button onClick={openModal}>Build Dog House</button>
      <ConfirmationModal isOpen={isModalOpen} onClose={closeModal} design={design} material={material} size={size} />
    </div>
  );
};

export default DogHouseBuilder;
