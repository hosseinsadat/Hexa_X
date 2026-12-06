[35msrc/App.svelte[m[36m:[m[32m8[m[36m:[m	import { [1;31mAPI_ADDRESS[m, WS_[1;31mAPI_ADDRESS[m } from "./config";
[35msrc/App.svelte[m[36m:[m[32m23[m[36m:[m	const ws = new WebSocket(`${WS_[1;31mAPI_ADDRESS[m}/api/control/manual/torque`);
[35msrc/App.svelte[m[36m:[m[32m48[m[36m:[m				const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/motor/status`);
[35msrc/App.svelte[m[36m:[m[32m97[m[36m:[m			motorStatusSocket = new WebSocket(`${WS_[1;31mAPI_ADDRESS[m}/api/motor/notification/status`);
[35msrc/config.sample.ts[m[36m:[m[32m1[m[36m:[mexport const [1;31mAPI_ADDRESS[m = "http://192.168.4.1"
[35msrc/config.sample.ts[m[36m:[m[32m2[m[36m:[mexport const WS_[1;31mAPI_ADDRESS[m = "ws://192.168.4.1"
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m6[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m92[m[36m:[m			fetch(`${[1;31mAPI_ADDRESS[m}/api/control/automatic/params`, {
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m98[m[36m:[m			fetch(`${[1;31mAPI_ADDRESS[m}/api/control/semiautomatic/params`, {
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m104[m[36m:[m			fetch(`${[1;31mAPI_ADDRESS[m}/api/control/smart/params`, {
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m118[m[36m:[m			await fetch(`${[1;31mAPI_ADDRESS[m}/api/motor/zero-pos`);
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m126[m[36m:[m		const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/params`);
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m197[m[36m:[m			await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/start`, { method: "PUT" });
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m198[m[36m:[m		else await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/stop`, { method: "PUT" });
[35msrc/home-page/control-tab.svelte[m[36m:[m[32m203[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/set-mode/${normalizedValue}`, {
[35msrc/home-page/control-tab/automatic-control-tab.svelte[m[36m:[m[32m6[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/control-tab/automatic-control-tab.svelte[m[36m:[m[32m76[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/automatic/params`, {
[35msrc/home-page/control-tab/automatic-control-tab.svelte[m[36m:[m[32m92[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/automatic/configs`, {
[35msrc/home-page/control-tab/manual-control-tab.svelte[m[36m:[m[32m6[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/control-tab/manual-control-tab.svelte[m[36m:[m[32m14[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/stop`, { method: "PUT" });
[35msrc/home-page/control-tab/semiautomatic-control-tab.d.svelte[m[36m:[m[32m2[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/control-tab/semiautomatic-control-tab.d.svelte[m[36m:[m[32m102[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/semiautomatic/params`, {
[35msrc/home-page/control-tab/semiautomatic-control-tab.d.svelte[m[36m:[m[32m121[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/semiautomatic/configs`, {
[35msrc/home-page/control-tab/smart-control-tab.svelte[m[36m:[m[32m5[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/control-tab/smart-control-tab.svelte[m[36m:[m[32m11[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/smart/params`, {
[35msrc/home-page/control-tab/smart-control-tab.svelte[m[36m:[m[32m24[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/control/smart/configs`, {
[35msrc/home-page/data-tab.svelte[m[36m:[m[32m4[m[36m:[m	import { [1;31mAPI_ADDRESS[m, WS_[1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/data-tab.svelte[m[36m:[m[32m404[m[36m:[m		logSocket = new WebSocket(`${WS_[1;31mAPI_ADDRESS[m}/api/log/system`);
[35msrc/home-page/data-tab.svelte[m[36m:[m[32m430[m[36m:[m		const socket = new WebSocket(`${WS_[1;31mAPI_ADDRESS[m}/api/stream/${streamName}`);
[35msrc/home-page/data-tab.svelte[m[36m:[m[32m771[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/motor`);
[35msrc/home-page/data-tab.svelte[m[36m:[m[32m807[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/motor/config`, {
[35msrc/home-page/patients-tab.svelte[m[36m:[m[32m3[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/patients-tab.svelte[m[36m:[m[32m6[m[36m:[m    fetch(`${[1;31mAPI_ADDRESS[m}/api/log/session/start`)
[35msrc/home-page/patients-tab.svelte[m[36m:[m[32m10[m[36m:[m    fetch(`${[1;31mAPI_ADDRESS[m}/api/log/session/stop`)
[35msrc/home-page/report-tab.svelte[m[36m:[m[32m49[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/home-page/report-tab.svelte[m[36m:[m[32m94[m[36m:[m			const lsResponse = await fetch(`${[1;31mAPI_ADDRESS[m}/api/fs/ls`, {
[35msrc/settings-page/about.svelte[m[36m:[m[32m6[m[36m:[m	import { [1;31mAPI_ADDRESS[m, WS_[1;31mAPI_ADDRESS[m } from "../config";
[35msrc/settings-page/about.svelte[m[36m:[m[32m32[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/version`);
[35msrc/settings-page/about.svelte[m[36m:[m[32m49[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/update/status`);
[35msrc/settings-page/about.svelte[m[36m:[m[32m64[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/update/check`);
[35msrc/settings-page/about.svelte[m[36m:[m[32m103[m[36m:[m			const response = await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/update`, {
[35msrc/settings-page/about.svelte[m[36m:[m[32m132[m[36m:[m		const ws = new WebSocket(`${WS_[1;31mAPI_ADDRESS[m}/api/stream/ota`);
[35msrc/top-bar.svelte[m[36m:[m[32m14[m[36m:[m	import { [1;31mAPI_ADDRESS[m } from "$src/config";
[35msrc/top-bar.svelte[m[36m:[m[32m24[m[36m:[m	const WIFI_[1;31mAPI_ADDRESS[m = `${[1;31mAPI_ADDRESS[m}/api/system/wifi`;
[35msrc/top-bar.svelte[m[36m:[m[32m59[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/restart`);
[35msrc/top-bar.svelte[m[36m:[m[32m63[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/restart`);
[35msrc/top-bar.svelte[m[36m:[m[32m67[m[36m:[m		await fetch(`${[1;31mAPI_ADDRESS[m}/api/system/restart`);
[35msrc/top-bar.svelte[m[36m:[m[32m77[m[36m:[m			const scanResponse = await fetch(`${WIFI_[1;31mAPI_ADDRESS[m}/scan`);
[35msrc/top-bar.svelte[m[36m:[m[32m97[m[36m:[m			const response = await fetch(WIFI_[1;31mAPI_ADDRESS[m);
[35msrc/top-bar.svelte[m[36m:[m[32m127[m[36m:[m			const response = await fetch(`${WIFI_[1;31mAPI_ADDRESS[m}/connect`, {
[35msrc/top-bar.svelte[m[36m:[m[32m153[m[36m:[m			await fetch(`${WIFI_[1;31mAPI_ADDRESS[m}/disconnect`);
