"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapExploreDetailItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class MapExploreDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.XOl = void 0, this.lml = e => {
            1 === e && (this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !1),
                Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Map", 69, "Click ExploreItem", [
                "ExploreType", this.XOl.ExploreType
            ])
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [4, UE.UIText],
            [3, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.lml]
        ]
    }
    Refresh(e, t, r) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 69, this.constructor.name, ["AreaId", e.AreaId], [
            "ExploreType", e.ExploreType
        ], ["ExploreProgressId", e.ExploreProgressId], ["ConfigId", e.ConfigId], ["IsSelected", t], [
            "GridIndex", r
        ]);
        var r = e.IsUnlocked(),
            i = this.GetText(4),
            o = this.GetText(3),
            r = (this.XOl = e, this.GetItem(1)
                ?.SetUIActive(!r), this.GetSprite(2)
                ?.SetUIActive(r), o.SetUIActive(r), r ? (this.SetSpriteByPath(e.Icon, this.GetSprite(2), !1), i
                    .ShowTextNew(e.GetNameId()), e.IsPercent() ? o.SetText(Math.floor(e.GetProgress())
                        .toString() + "%") : o.SetText(e.GetCurrentCount() + "/" + e.GetTotalCount()), r = e
                    .IsCompleted(), i.SetChangeColor(r, i.changeColor), o.SetChangeColor(r, o.changeColor)) : (i
                    .ShowTextNew(e.LockDescId), i.SetChangeColor(!1, i.changeColor)), t ? 1 : 0);
        this.GetExtendToggle(0)
            ?.SetToggleState(r), this.T7C()
    }
    T7C() {
        var e = ConfigManager_1.ConfigManager.ExploreProgressConfig.GetExploreProgressConfigById(this.XOl
            .ConfigId);
        this.GetItem(5)
            .SetUIActive(!1), e && 1 === e.TagType && (e = ConfigManager_1.ConfigManager.VillageInfrConfig
                .GetTreeConfigByAreaId(this.XOl.AreaId)) && ModelManager_1.ModelManager.VillageInfrModel
            .GetTreeData(e.Id)
            ?.Status !== Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete && (this.GetItem(5)
                .SetUIActive(!0), this.GetText(6)
                .ShowTextNew("VillageInfr_Tag"))
    }
    OnSelected() {
        this.GetExtendToggle(0)
            ?.SetToggleState(1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MapExploreDetailItemClick, this.XOl)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0)
    }
    GetBtnRootItem() {
        return this.GetExtendToggle(0)
            .RootUIComp
    }
}
exports.MapExploreDetailItem = MapExploreDetailItem;
//# sourceMappingURL=MapExploreDetailItem.js.map
