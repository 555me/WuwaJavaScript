"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLog = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class BulletLog {
    static ToPairs(o) {
        var e, r;
        return o ? (e = o.BulletEntityId, r = ModelManager_1.ModelManager.BulletModel.GetBulletHandleById(e), [
            ["子弹表ID", o.BulletRowName],
            ["子弹实体ID", e],
            ["发射者实体ID", o.AttackerCreatureDataComp?.GetCreatureDataId()],
            ["发射者名称", o.AttackerActorComp?.Owner?.GetName()],
            ["子弹服务器ID", r?.W5n + "," + r?.cVn]
        ]) : []
    }
    static Debug(o, e, ...r) {
        Info_1.Info.IsPlayInEditor && (o = o?.GetComponent(24))
            ?.Valid && o.AddBulletDebugLogString(e, ...r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20,
                e, ...r)
    }
    static Info(o, e, ...r) {
        Info_1.Info.IsPlayInEditor && (o = o?.GetComponent(24))
            ?.Valid && o.AddBulletDebugLogString(e, ...r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 20, e,
                ...r)
    }
    static Warn(o, e, ...r) {
        Info_1.Info.IsPlayInEditor && (o = o?.GetComponent(24))
            ?.Valid && o.AddBulletDebugLogString(e, ...r), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 20, e,
                ...r)
    }
    static Error(o, e, ...r) {
        Info_1.Info.IsPlayInEditor && (o = o?.GetComponent(24))
            ?.Valid && o.AddBulletDebugLogString(e, ...r), Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20,
                e, ...r)
    }
}
exports.BulletLog = BulletLog;
//# sourceMappingURL=BulletLog.js.map
