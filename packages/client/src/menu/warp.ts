import Menu from './menu';

import log from '../lib/log';

import { Modules } from '@kaetram/common/network';

import type Player from '../entity/character/player/player';

const PLAYER_MARKER_BOUNDS = {
    minX: 5,
    maxX: 90,
    minY: 8,
    maxY: 82
};

const PLAYER_MARKER_ANCHORS = [
    // Current custom spawn and the legacy town warp both represent the main town.
    { worldX: 328, worldY: 892, mapX: 49, mapY: 28 },
    { worldX: 188, worldY: 157, mapX: 49, mapY: 28 },

    // Existing legacy warp icons used as visual landmarks on the illustrated map.
    { worldX: 411, worldY: 288, mapX: 9, mapY: 31 },
    { worldX: 319, worldY: 281, mapX: 65, mapY: 39 },
    { worldX: 343, worldY: 127, mapX: 50, mapY: 67 },
    { worldX: 266, worldY: 158, mapX: 28, mapY: 67 },
    { worldX: 43, worldY: 313, mapX: 7, mapY: 78 }
];

export default class Warp extends Menu {
    public override identifier: number = Modules.Interfaces.Warp;

    private list: NodeListOf<HTMLElement> = document.querySelectorAll('.map-button')!;
    private areaList: NodeListOf<HTMLButtonElement> = document.querySelectorAll(
        '.map-area-button[data-warp-id]'
    )!;
    private playerMarker: HTMLElement = document.querySelector('#map-player-marker')!;
    private markerInterval = 0;

    private selectCallback?: (id: number) => void;

    public constructor(private player: Player) {
        super('#map-frame', '#close-map-frame', '#warp-button');

        for (let element of this.list)
            element.addEventListener('click', () => this.handleWarp(element));

        for (let element of this.areaList)
            element.addEventListener('click', () => this.handleAreaWarp(element));
    }

    /**
     * Shows the warp map and starts updating the current player marker.
     */

    public override show(): void {
        super.show();
        this.updatePlayerMarker();

        window.clearInterval(this.markerInterval);
        this.markerInterval = window.setInterval(() => this.updatePlayerMarker(), 250);
    }

    /**
     * Hides the warp map and stops marker updates while the window is closed.
     */

    public override hide(): void {
        window.clearInterval(this.markerInterval);
        super.hide();
    }

    /**
     * Converts the player's world grid position into the illustrated world map.
     * The map frame is stylized, so the marker is constrained to the useful
     * island area instead of being projected across the whole ocean frame.
     */

    private updatePlayerMarker(): void {
        let { x, y } = this.getMarkerPosition(this.player.gridX, this.player.gridY);

        this.playerMarker.style.left = `${x}%`;
        this.playerMarker.style.top = `${y}%`;
    }

    /**
     * Uses visual anchor points because the illustrated map does not match the
     * raw world dimensions. Known town/warp coordinates are mapped to their
     * visible island positions and nearby movement is interpolated smoothly.
     * @param worldX The player's world grid x coordinate.
     * @param worldY The player's world grid y coordinate.
     * @returns A calibrated percentage position inside the map frame.
     */

    private getMarkerPosition(worldX: number, worldY: number): Position {
        let totalWeight = 0,
            x = 0,
            y = 0;

        for (let anchor of PLAYER_MARKER_ANCHORS) {
            let distance = Math.hypot(worldX - anchor.worldX, worldY - anchor.worldY);

            if (distance < 1)
                return {
                    x: anchor.mapX,
                    y: anchor.mapY
                };

            let weight = 1 / distance ** 2;

            totalWeight += weight;
            x += anchor.mapX * weight;
            y += anchor.mapY * weight;
        }

        return {
            x: this.clampMarker(x / totalWeight, 'x'),
            y: this.clampMarker(y / totalWeight, 'y')
        };
    }

    /**
     * Keeps the marker inside the visible illustrated map frame.
     * @param value The calculated percentage value.
     * @param axis Which visual marker bounds to use.
     * @returns A clamped percentage value.
     */

    private clampMarker(value: number, axis: 'x' | 'y'): number {
        let min = axis === 'x' ? PLAYER_MARKER_BOUNDS.minX : PLAYER_MARKER_BOUNDS.minY,
            max = axis === 'x' ? PLAYER_MARKER_BOUNDS.maxX : PLAYER_MARKER_BOUNDS.maxY;

        return Math.min(Math.max(value, min), max);
    }

    /**
     * Handles the interaction when a warp element is clicked.
     * Extracts the id of the warp button, and sends a packet
     * to the server containing the id.
     * @param element Which warp button is being clicked.
     */

    private handleWarp(element: HTMLElement): void {
        let id = parseInt(element.id.replace('warp', ''));

        if (isNaN(id)) return log.error('Invalid warp element clicked.');

        this.selectWarp(id);
    }

    /**
     * Handles the MMORPG area list buttons. These still send the regular warp id
     * through the server flow; no teleport position is resolved on the client.
     * @param element Which area button is being clicked.
     */

    private handleAreaWarp(element: HTMLButtonElement): void {
        let id = parseInt(element.dataset.warpId || '');

        if (isNaN(id)) return log.error('Invalid map area warp clicked.');

        this.selectWarp(id);
    }

    /**
     * Sends the selected warp id to the menu callback and closes the map.
     * @param id The warp id registered in Modules.Warps.
     */

    private selectWarp(id: number): void {
        this.selectCallback?.(id);

        this.hide();
    }

    /**
     * Callback for when the warp is clicked.
     * @param callback Contains the id of the warp.
     */

    public onSelect(callback: (id: number) => void): void {
        this.selectCallback = callback;
    }
}
