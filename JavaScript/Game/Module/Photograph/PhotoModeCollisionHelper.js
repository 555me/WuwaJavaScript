"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoModeCollisionHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
GravityUtils_1 = require("../../Utils/GravityUtils");
class PhotoModeCollisionHelper
{
    static IsModeCollisionBlocked(e)
    {
        var o, r, l;
        a = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        i = a?.Actor;
        return a && i && (o = a.DefaultRadius, (l = ConfigManager_1.ConfigManager.PhotographConfig.GetModeCollisionRadius(e, o)) !== o) && ((o = new UE.TraceCapsuleElement).bIsSingle = !0; o.bIgnoreSelf = !0; o.bTraceComplex = !1; o.WorldContextObject = GlobalData_1.GlobalData.World; o.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround); l = l * a.ActorScaleProxy.X; r = Math.max(a.ScaledHalfHeight, l); o.Radius = l; o.HalfHeight = r, o.ActorsToIgnore.Add(i); l = Vector_1.Vector.Create(a.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(a, l, r - a.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o, l), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o, l), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(this.uHM) ? (o.SetDrawDebugTrace(2); o.DrawTime = 5; o.SetTraceColor(0, 1, 0, 1); o.SetTraceHitColor(1, 0, 0, 1)) : o.SetDrawDebugTrace(0), TraceElementCommon_1.TraceElementCommon.CapsuleTrace(o, "PhotoModeCollisionHelper.IsModeCollisionBlocked")) && o.HitResult?.bBlockingHit ? (i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照模式预检:放大碰撞体会与场景碰撞,禁止进入", ["Mode", e], ["CheckRadius", o.Radius], ["HalfHeight", o.HalfHeight]),
        {
            Blocked: !0,
            Tips: i?.CollisionBlockedTip
        }) :
        {
            Blocked: !1,
            Tips: void 0
        }
    }
}(exports.PhotoModeCollisionHelper = PhotoModeCollisionHelper).uHM = "PhotoModeCollision";
//# sourceMappingURL=PhotoModeCollisionHelper.js.map
