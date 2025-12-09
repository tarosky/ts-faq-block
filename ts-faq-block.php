<?php
/**
 * Plugin Name:       Tarosky FAQ Block
 * Description:       A simple FAQ block with question and answer. Compatible replacement for Yoast SEO FAQ block with Microdata schema support.
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            SUSPENDED
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       ts-faq-block
 *
 * @package Tarosky
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Disable Yoast SEO's FAQ block registration.
 *
 * This allows our block to take over the yoast/faq-block namespace.
 */
add_filter( 'wpseo_enable_structured_data_blocks', '__return_false' );

/**
 * Registers the block using a `blocks-manifest.php` file.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 */
function tarosky_ts_faq_block_block_init() {
	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
		return;
	}

	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
	}

	$manifest_data = require __DIR__ . '/build/blocks-manifest.php';
	foreach ( array_keys( $manifest_data ) as $block_type ) {
		register_block_type( __DIR__ . "/build/{$block_type}" );
	}
}
add_action( 'init', 'tarosky_ts_faq_block_block_init' );
