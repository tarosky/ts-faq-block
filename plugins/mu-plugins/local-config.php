<?php
/**
 * Plugin Local Env Config
 * Description: Must-use plugin for local env
 * Version: 1.0.0
 * Author: Tarosky
 */

// Prevent direct access
if ( ! defined('ABSPATH' ) ) {
    exit;
}

// Only on local env.
if ( 'local' !== wp_get_environment_type() ) {
	return;
}

/**
 * ローカル環境用：簡易ログイン機能
 *
 * wp-config.php で TS_LOGGED_IN_AS 定数を設定すると、
 * すべてのリクエストで指定されたユーザーとして自動ログイン。
 *
 * npm run cli config set TS_LOGGED_IN_AS someuser
 *
 * ローカル環境でのみ動作します。
 * Chrome DevTools MCPのようなセッション/クッキーを保持できない環境でのテスト用。
 */
add_filter( 'determine_current_user', function( $user_id ) {

	// TS_LOGGED_IN_AS 定数から対象ロールを取得
	if ( ! defined( 'TS_LOGGED_IN_AS' ) || empty( TS_LOGGED_IN_AS ) ) {
		return $user_id;
	}

	// ユーザーを取得
	$user = get_user_by( 'login', TS_LOGGED_IN_AS );
	if ( ! $user ) {
		return $user_id;
	}

	// 既に同じユーザーIDが設定されている場合は何もしない
	if ( $user_id && (int) $user_id === (int) $user->ID ) {
		return $user_id;
	}

	// 新しいユーザーでログイン
	wp_set_current_user( $user->ID, $user->user_login );
	wp_set_auth_cookie( $user->ID, true );
	return $user->ID;
}, 30 );

/**
 * ローカル環境用：auth_redirect() のオーバーライド
 *
 * Chrome DevTools MCPのようにクッキーを保持できない環境で、
 * wp-adminにアクセスできるようにする。
 *
 * ローカル環境でのみこの簡易版を使用し、本番環境ではWordPressコアの実装を使用。
 */
if ( ! function_exists( 'auth_redirect' ) && 'local' === wp_get_environment_type() ) {
	function auth_redirect() {
		// ログイン済みなら認証OK
		if ( get_current_user_id() ) {
			return;
		}

		// 未ログインならログインページへリダイレクト
		nocache_headers();

		$redirect = set_url_scheme( 'http://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'] );
		$login_url = wp_login_url( $redirect, true );

		wp_redirect( $login_url );
		exit;
	}
}
