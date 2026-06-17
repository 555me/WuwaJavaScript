"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SceneItemCaptureController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
PhotoCollectionAll_1 = require("../../../../Core/Define/ConfigQuery/PhotoCollectionAll");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EffectSystem_1 = require("../../../Effect/EffectSystem");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
BattleNetController_1 = require("../../../World/Controller/BattleNetController");
class PhotoCollectionCheck
{

    static Ls0(e, t)
    {

        e = e?.GetPbEntityInitData();
        if (e) return (0, IComponent_1.getComponent)(e.ComponentsData, t)
    }
    static IsValidTdCollect(e)
    {

        if (this.Ls0(e, "CollectComponent"))
        {

            e = this.Ls0(e, "InteractComponent");
            if (e)
                for (const o of e.Options)
                {

                    if ("Auto" === o.DoIntactType) return !1;
                    if ("Actions" === o.Type.Type)
                    {

                        var t = o.Type;
                        if (t) return 1 === t.Actions.length && "Collect" === t.Actions[0].Name
                    }
                }
        }
        return !1
    }
    static IsValidTdSoundBox(e)
    {

        return !!PhotoCollectionCheck.IsTemplateIdAllowed(e, 2) && !!this.Ls0(e, "CollectComponent") && !!this.Ls0(e, "InteractComponent")
    }
    static IsValidTdDestructible(e)
    {

        return !!this.Ls0(e, "DestructibleItem") && !!this.IsTemplateIdAllowed(e, 3)
    }
    static GetTemplateIdFilterStatus(e, t)
    {

        if (0 === this.jQp.size)
            for (const o of PhotoCollectionAll_1.configPhotoCollectionAll.GetConfigList()) this.jQp.set(o.Id, [o.WhiteList, o.BlackList]);
        t = this.jQp.get(t);
        return t ? (e = e.GetTemplateId(), t[0] && t[0].includes(e) ? 1 : t[1] && t[1].includes(e) ? 0 : -1) : -1
    }
    static IsTemplateIdAllowed(e, t)
    {

        return 1 === PhotoCollectionCheck.GetTemplateIdFilterStatus(e, t)
    }
}
PhotoCollectionCheck.jQp = new Map;
class SceneItemCaptureController extends ControllerBase_1.ControllerBase
{

    static CanQuickCollect(e)
    {

        return !!(e && e.Valid && ("VisionItem" === e.GetComponent(329)?.GetEntityModelType() || (e = e.GetComponent(0)) && (PhotoCollectionCheck.IsValidTdCollect(e) || PhotoCollectionCheck.IsValidTdSoundBox(e) || PhotoCollectionCheck.IsValidTdDestructible(e))))
    }
    static IsVisible(e)
    {

        if (e && e.Valid)
        {

            var t = e.GetComponent(159);
            if (t && 0 < t.GetEffectHandle())
            {

                t = EffectSystem_1.EffectSystem.GetSureEffectActor(t.GetEffectHandle());
                if (t && t.IsValid() && t.WasRecentlyRenderedOnScreen()) return !0
            }
            t = e.GetComponent(217);
            if (t)
            {

                e = t.GetInteractionMainActor();
                if (e)
                {

                    var o = (0, puerts_1.$ref)(void 0);
                    r = (e.GetAttachedActorDescendants(o, !0), (0, puerts_1.$unref)(o));
                    if (r && 0 < r.Num())
                        for (let e = 0; e < r.Num(); e++)
                        {

                            var l = r.Get(e);
                            if (l && l.IsValid() && l.WasRecentlyRenderedOnScreen()) return !0
                        }
                }
                var i = t.GetAllActorsInSceneInteractionLevel();
                if (i)
                    for (let e = 0; e < i.Num(); e++)
                    {

                        var n = i.Get(e);
                        if (n && n.IsValid() && n.WasRecentlyRenderedOnScreen()) return !0
                    }
            }
        }
        return !1
    }
    static CollectItemsInViewport()
    {

        var e = Global_1.Global.CharacterController;
        if (e)
        {

            var t, o;
            r = [];
            l = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
            for (const i of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) this.CanQuickCollect(i?.Entity) && this.IsVisible(i?.Entity) && (t = i.Entity.GetComponent(0); o = i.Entity.GetComponent(1), UE.GameplayStatics.D_ProjectWorldToScreen(e, o.ActorLocation, l, !1)) && r.push(t.GetCreatureDataId());
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "批量收集视口中的所有采集物", ["num", r.length]);
            this.R4p(r)
        }
    }
    static R4p(e)
    {

        0 !== e.length && BattleNetController_1.BattleNetController.RequestBatchCollect(e).then(e =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "批量收集采集物 成功", ["", e.length])
        })
    }
}
exports.SceneItemCaptureController = SceneItemCaptureController;
//# sourceMappingURL=SceneItemCaptureController.js.map
