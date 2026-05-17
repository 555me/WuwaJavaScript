"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemCaptureController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    PhotoCollectionAll_1 = require("../../../../Core/Define/ConfigQuery/PhotoCollectionAll"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BattleNetController_1 = require("../../../World/Controller/BattleNetController");
class PhotoCollectionCheck {
    static IsValidAction(e) {
        e = e.GetTemplateData("InteractComponent");
        if (e)
            for (const t of e.Options) {
                var o = t.Type;
                if (o) return 1 === o.Actions.length && "Collect" === o.Actions[0].Name
            }
        return !1
    }
    static GetIdState(e, o) {
        if (0 === this.jQp.size)
            for (const t of PhotoCollectionAll_1.configPhotoCollectionAll.GetConfigList()) this.jQp.set(t.Id, [t.WhiteList, t.BlackList]);
        o = this.jQp.get(o);
        return o ? (e = e.GetTemplateId(), o[0] && o[0].includes(e) ? 1 : o[1] && o[1].includes(e) ? 0 : -1) : -1
    }
}
PhotoCollectionCheck.jQp = new Map;
class SceneItemCaptureController extends ControllerBase_1.ControllerBase {
    static CollectItemsInViewport() {
        var e = Global_1.Global.CharacterController;
        if (e) {
            var o = [],
                t = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
            for (const n of ModelManager_1.ModelManager.CreatureModel.GetAllEntities())
                if (n?.Valid && n.Entity) {
                    var r = n.Entity.GetComponent(329);
                    if (r) {
                        var l = n.Entity.GetComponent(0),
                            r = r.GetEntityModelType();
                        if ("Collect" === r) {
                            if (!PhotoCollectionCheck.IsValidAction(l)) continue;
                            if (0 === PhotoCollectionCheck.GetIdState(l, 1)) continue
                        } else if ("SoundBox" === r) {
                            if (1 !== PhotoCollectionCheck.GetIdState(l, 2)) continue
                        } else {
                            if ("Destructible" !== r) continue;
                            if (1 !== PhotoCollectionCheck.GetIdState(l, 3)) continue
                        }
                        r = n.Entity.GetComponent(1);
                        r && UE.GameplayStatics.D_ProjectWorldToScreen(e, r.ActorLocation, t, !1) && o.push(l.GetCreatureDataId())
                    }
                } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 96, "批量收集视口中的所有采集物", ["num", o.length]), this.R4p(o)
        }
    }
    static R4p(e) {
        0 !== e.length && BattleNetController_1.BattleNetController.RequestBatchCollect(e).then(e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "批量收集采集物 成功", ["", e.length])
        })
    }
}
exports.SceneItemCaptureController = SceneItemCaptureController;
//# sourceMappingURL=SceneItemCaptureController.js.map