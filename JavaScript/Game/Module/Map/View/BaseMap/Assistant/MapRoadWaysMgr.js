"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRoadWayView = exports.MapRoadWaysMgr = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class MapRoadWaysMgr {
    constructor(e) {
        this._Ui = 0, this.ERi = void 0, this.smf = [], this.a5f = [], this.h5f = Vector2D_1.Vector2D.Create(), this.kG = Vector_1.Vector.Create(), this.l5f = "/Game/Aki/UI/UIResources/UiWorldMap/Prefabs/UiItem_MapRoadWay_Prefab.UiItem_MapRoadWay_Prefab", this.OnMapSetup = () => {
            this._5f(), this.u5f()
        }, this._Ui = e.MapId, this.ERi = e.Container, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.OnMapSetup), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MapOpenFogChange, this.OnMapSetup), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MapOpenFogFullUpdate, this.OnMapSetup)
    }
    _5f() {
        for (const e of this.smf) e.SetUiActive(!1), this.a5f.push(e);
        this.smf.length = 0
    }
    async u5f() {
        var e = ConfigManager_1.ConfigManager.MapConfig?.GetMapRoadWaysByMapId(this._Ui);
        if (e && 0 !== e.length) {
            var t = [];
            for (const i of e) this.YYf(i) && t.push(this.c5f(this._Ui, i.ResourcePath, i.UiPosition, i.UiScale));
            await Promise.all(t)
        }
    }
    YYf(e) {
        if (0 < e.RoadBuildId) {
            var t = ModelManager_1.ModelManager.InfrastructureModel?.GetRoadDataByRoadId(e.RoadBuildId);
            if (!t || t.Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete) return !1
        }
        for (const i of e.FogIdArray)
            if (!ModelManager_1.ModelManager.MapModel?.CheckFogUnlocked(i)) return !1;
        return !0
    }
    async c5f(t, i, s, a) {
        if (t === this._Ui) {
            let e = this.a5f.pop();
            (e || (await (e = new MapRoadWayView).CreateThenShowByPathAsync(this.l5f, this.ERi), t === this._Ui) ? (e.SetUiActive(!0), e.SetTexture(i), this.h5f.Set(s[0], s[1]), e.GetRootItem().SetAnchorOffset(this.h5f.ToUeVector2D()), this.kG.Set(a, a, a), e.GetRootItem().SetUIItemScale(this.kG.ToUeVectorOld()), this.smf) : (e.SetUiActive(!1), this.a5f)).push(e)
        }
    }
    OnChangeWorldMap(e) {
        this._Ui = e, this.OnMapSetup()
    }
    Dispose() {
        for (const e of this.smf) e.Destroy();
        this.smf.length = 0;
        for (const t of this.a5f) t.Destroy();
        this.a5f.length = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.OnMapSetup), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogChange, this.OnMapSetup), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogFullUpdate, this.OnMapSetup)
    }
}
exports.MapRoadWaysMgr = MapRoadWaysMgr;
class MapRoadWayView extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    SetTexture(e) {
        const t = this.GetTexture(0);
        this.TrySetTextureByPath(e, t, void 0, () => {
            t?.SetSizeFromTexture()
        })
    }
}
exports.MapRoadWayView = MapRoadWayView;
//# sourceMappingURL=MapRoadWaysMgr.js.map