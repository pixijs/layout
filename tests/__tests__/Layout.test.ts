import { Application, Container, Sprite, Texture } from 'pixi.js';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../../src/index';

describe('Layout', async () => {
    let app: Application;

    beforeEach(async () => {
        app = new Application();

        await app.init({ width: 800, height: 600 });
    });

    afterEach(() => {
        app.destroy(true);
    });

    it('should return the real position and scale after a manual layout update', async () => {
        app.stage.layout = { width: 800, height: 600, justifyContent: 'center', alignItems: 'center' };

        const container = new Container({ layout: { width: 200, height: 100 } });
        const sprite = new Sprite({ texture: Texture.WHITE, layout: { width: 160, height: 80, objectFit: 'fill' } });

        app.stage.addChild(container, sprite);

        // no render has happened yet
        app.renderer.layout.update(app.stage);

        expect(container.layout!.computedPixiLayout.x).toBe(220);
        expect(container.layout!.realX).toBe(220);
        expect(container.layout!.realY).toBe(250);

        expect(sprite.layout!.realX).toBe(420);
        expect(sprite.layout!.realY).toBe(260);
        expect(sprite.layout!.realScaleX).toBe(160 / Texture.WHITE.width);
        expect(sprite.layout!.realScaleY).toBe(80 / Texture.WHITE.height);
    });
});
