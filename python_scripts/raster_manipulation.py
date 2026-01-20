
import numpy as np
import matplotlib.pyplot as plt
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def manipulate_raster():
    """
    Creates a 1000x10000 array with random numbers, performs calculations on it,
    and saves the resulting array as an image.
    """
    # Create a 1,000x10,000 array with random numbers ranging 0-65535
    logging.info("Creating the initial 1000x10000 array...")
    original_array = np.random.randint(0, 65536, size=(1000, 10000), dtype=np.uint16)
    final_array = original_array.copy().astype(np.float32) # Use a float copy for calculations

    # Create a mask for non-zero cells to avoid log10(0)
    non_zero_mask = original_array > 0
    
    # Calculate Log_data = 10 * log10(a) for non-zero cells
    logging.info("Calculating Log_data for non-zero cells...")
    log_data = np.full(original_array.shape, np.nan, dtype=np.float32) # Initialize with NaN
    log_data[non_zero_mask] = 10 * np.log10(original_array[non_zero_mask])

    # Create a mask for Log_data < 13
    log_data_mask = log_data < 13

    # Apply the final calculation: Final array = 2 * Log_data where Log_data < 13
    logging.info("Applying final calculation for cells where Log_data < 13...")
    final_array[log_data_mask] = 2 * log_data[log_data_mask]

    # Plot and save the array as an image
    logging.info("Plotting and saving the final array as an image...")
    plt.figure(figsize=(15, 10)) # Adjust figure size for better aspect ratio
    plt.imshow(final_array, cmap='viridis', aspect='auto')
    plt.title('Final Raster Array')
    plt.colorbar(label='Final Value')
    plt.xlabel('X-coordinate')
    plt.ylabel('Y-coordinate')
    
    try:
        plt.savefig('raster_image.png')
        logging.info("Successfully saved 'raster_image.png'.")
    except Exception as e:
        logging.error(f"Failed to save image: {e}")

if __name__ == '__main__':
    manipulate_raster()
