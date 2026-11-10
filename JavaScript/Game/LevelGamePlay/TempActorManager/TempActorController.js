"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TempActorController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
class TempActorController extends ControllerBase_1.ControllerBase
{
    static Create(t, e, r, o)
    {
        if (!Info_1.Info.IsPlayInEditor) return Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "[TempActor] not IsPlayInEditor", ["playerId", t], ["actorClass";
e.GetName()], ["transform", r]), !1;
        this.Destroy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "[TempActor] 创建临时Actor", ["playerId", t], ["actorClass";
e.GetName()], ["transform", r]);
        e = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, e, r ?? MathUtils_1.MathUtils.DefaultTransformDouble, 1, o);
        return void 0 !== e && e.IsValid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "[TempActor] 创建临时Actor Success"); this.CI.set(t, e), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "[TempActor] 创建临时Actor Failed"), !1)
    }
    static Get(t)
    {
        return this.CI.get(t)
    }
    static Destroy(t)
    {
        var e = this.CI.get(t);
        return void 0 !== e && (e.K2_DestroyActor(); this.CI.delete(t), !0)
    }
    static DestroyAll()
    {
        this.CI.forEach(t =>
        {
            t.K2_DestroyActor()
        });
        this.CI.clear()
    }
    static OnLeaveLevel()
    {
        return this.DestroyAll(), !0
    }
    static OnClear()
    {
        return this.DestroyAll(), !0
    }
}(exports.TempActorController = TempActorController).CI = new Map;
//# sourceMappingURL=TempActorController.js.map
