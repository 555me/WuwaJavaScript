"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightCamera = void 0;
const Log_1 = require("../../Core/Common/Log");
Entity_1 = require("../../Core/Entity/Entity");
StatDefine_1 = require("../Common/StatDefine");
GameBudgetAllocatorConfigCreator_1 = require("../World/Define/GameBudgetAllocatorConfigCreator");
FightCameraDisplayComponent_1 = require("./FightCameraDisplayComponent");
FightCameraLogicComponent_1 = require("./FightCameraLogicComponent");
class FightCamera extends Entity_1.Entity
{
    constructor()
    {
        super(...arguments);
        this.xL0 = void 0;
        this.Zhe = void 0;
        this.ele = void 0
    }
    static StaticGameBudgetConfig()
    {
        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTick2Config
    }
    get CameraModel()
    {
        return this.xL0
    }
    get LogicComponent()
    {
        return this.Zhe
    }
    get DisplayComponent()
    {
        return this.ele
    }
    OnCreate(t)
    {
        return t ? (this.xL0 = t, !!this.AddComponent(FightCameraLogicComponent_1.FightCameraLogicComponent, 0, t) && !!this.AddComponent(FightCameraDisplayComponent_1.FightCameraDisplayComponent, 0, t) && (this.RegisterToGameBudgetController(void 0), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "Invalid CameraModelInstance on Create FightCamera"), !1)
    }
    OnStart()
    {
        return this.Zhe = this.GetComponent(5);
        this.ele = this.GetComponent(4), !0
    }
    OnClear()
    {
        return this.xL0 = void 0;
        this.Zhe = void 0, !(this.ele = void 0)
    }
    Tick(t)
    {
        StatDefine_1.BATTLESTAT_ENABLED && StatDefine_1.battleStat.FightCameraTick?.Start(), super.Tick(t), StatDefine_1.BATTLESTAT_ENABLED && StatDefine_1.battleStat.FightCameraTick?.Stop()
    }
}
exports.FightCamera = FightCamera;
//# sourceMappingURL=FightCamera.js.map
