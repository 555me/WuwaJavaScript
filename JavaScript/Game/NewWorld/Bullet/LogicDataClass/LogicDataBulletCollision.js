"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const LogicDataBase_1 = require("./LogicDataBase");
class LogicDataBulletCollision extends LogicDataBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.DestroyType = 0;
        this.BulletPosition = 0;
        this.BulletRowName = void 0;
        this.EffectCollision = void 0;
        this.PositionOffset = void 0;
        this.RotationOffset = void 0;
        this.ScreenShake = void 0;
        this.CameraModified = void 0;
        this.TriggerBulletIds = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
}
exports.default = LogicDataBulletCollision;
//# sourceMappingURL=LogicDataBulletCollision.js.map
