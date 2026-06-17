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
        this._Ui = 0, this.z3t = void 0, this.ERi = void 0, this.Fgf = [], this.OWf = [], this.GWf = Vector2D_1
            .Vector2D.Create(), this.kG = Vector_1.Vector.Create(), this.FWf =
            "/Game/Aki/UI/UIResources/UiWorldMap/Prefabs/UiItem_MapRoadWay_Prefab.UiItem_MapRoadWay_Prefab", this
            .OnMapSetup = () => {
                this.NWf(), this.VWf()
            }, this._Ui = e.MapId, this.z3t = e.InstanceDungeonId, this.ERi = e.Container, EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.OnMapSetup), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.MapOpenFogChange, this.OnMapSetup), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.MapOpenFogFullUpdate, this.OnMapSetup)
    }
    NWf() {
        for (const e of this.Fgf) e.SetUiActive(!1), this.OWf.push(e);
        this.Fgf.length = 0
    }
    async VWf() {
        var e = ConfigManager_1.ConfigManager.MapConfig?.GetMapRoadWaysByMapId(this._Ui);
        if (e && 0 !== e.length) {
            var t = [];
            for (const i of e) this.wfg(i) && t.push(this.HWf(this._Ui, i.ResourcePath, i.UiPosition, i.UiScale));
            await Promise.all(t)
        }
    }
    wfg(e) {
        if (0 < e.RoadBuildId) {
            var t = ModelManager_1.ModelManager.InfrastructureModel?.GetRoadDataByRoadId(e.RoadBuildId);
            if (!t || t.Status !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete) return !1
        }
        t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.z3t);
        if (t?.MapConfigId === this._Ui && (!ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(this.z3t) &&
                !e.ShowDungeonList.includes(this.z3t))) return !1;
        for (const i of e.FogIdArray)
            if (!ModelManager_1.ModelManager.MapModel?.CheckFogUnlocked(i)) return !1;
        return !0
    }
    async HWf(t, i, s, a) {
        if (t === this._Ui) {
            let e = this.OWf.pop();
            (e || (await (e = new MapRoadWayView)
                .CreateThenShowByPathAsync(this.FWf, this.ERi), t === this._Ui) ? (e.SetUiActive(!0), e
                .SetTexture(i), this.GWf.Set(s[0], s[1]), e.GetRootItem()
                .SetAnchorOffset(this.GWf.ToUeVector2D()), this.kG.Set(a, a, a), e.GetRootItem()
                .SetUIItemScale(this.kG.ToUeVectorOld()), this.Fgf) : (e.SetUiActive(!1), this.OWf))
            .push(e)
        }
    }
    OnChangeWorldMap(e) {
        this._Ui = e, this.OnMapSetup()
    }
    Dispose() {
        for (const e of this.Fgf) e.Destroy();
        this.Fgf.length = 0;
        for (const t of this.OWf) t.Destroy();
        this.OWf.length = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate,
            this.OnMapSetup), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogChange, this
            .OnMapSetup), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogFullUpdate, this
            .OnMapSetup)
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
