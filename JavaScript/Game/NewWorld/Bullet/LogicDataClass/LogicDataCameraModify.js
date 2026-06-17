"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const LogicDataBase_1 = require("./LogicDataBase");
class LogicDataCameraModify extends LogicDataBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Player = 0;
        this.Tag = void 0;
        this.Duration = -0;
        this.BlendIn = -0;
        this.BlendOut = -0;
        this.BlendOutInterrupt = -0;
        this.ModifierSettings = void 0;
        this.ClientType = 0;
        this.CameraAttachSocket = "CameraPosition";
        this.Conditions = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
}
exports.default = LogicDataCameraModify;
//# sourceMappingURL=LogicDataCameraModify.js.map
