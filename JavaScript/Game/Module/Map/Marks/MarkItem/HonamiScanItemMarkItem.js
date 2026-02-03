"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiScanItemMarkItem = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MarkDefine_1 = require("../../Mark/MarkDefine"),
    HonamiScanItemMarkItemView_1 = require("../MarkItemView/HonamiScanItemMarkItemView"),
    ServerMarkItem_1 = require("./ServerMarkItem");
class HonamiScanItemMarkItem extends ServerMarkItem_1.ServerMarkItem {
    constructor() {
        super(...arguments), this.InnerView = void 0, this.IsDirty = !1, this.yIf = !1, this.OnSubMapChanged = () => {
            this.ECf()
        }
    }
    OnInitialize() {
        super.OnInitialize();
        var e = this.ServerMarkInfo,
            e = (this.SetTrackData(e.TrackTarget), MarkDefine_1.HONAMI_SCAN_MARK_ITEM_ID);
        this.SIf(), this.SetConfigId(e), this.UpdateVisibleRelativeState(), this.Qvm(), this.yn_(), this.ECf(), 2 === this.MapType && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate, this.OnSubMapChanged)
    }
    OnDestroy() {
        2 === this.MapType && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate, this.OnSubMapChanged)
    }
    get InstanceDungeonId() {
        return this.ServerMarkInfo.InstanceDungeonId
    }
    GetMarkItemViewType() {
        return 30
    }
    CreateView() {
        return new HonamiScanItemMarkItemView_1.HonamiScanItemMarkItemView(this)
    }
    SetConfigId(e) {
        this.OnSetConfigId(e)
    }
    OnSetConfigId(e) {
        e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        this.OnAfterSetConfigId({
            ShowRange: e.ShowRange,
            MarkPic: e.UnlockMarkPic,
            ShowPriority: e.ShowPriority,
            Scale: e.Scale,
            CornerScale: e.CornerScale
        })
    }
    OnAfterSetConfigId(e) {
        e && (e.ShowRange && (this.MinShowScale = e.ShowRange[0] ?? 0, this.MaxShowScale = e.ShowRange[1] ?? 0), this.Qvm(), e.ShowPriority && (this.ShowPriority = e.ShowPriority), this.ConfigScale = e.Scale ?? 1, this.CornerScale = e.CornerScale ?? 1)
    }
    SIf() {
        void 0 !== this.EntityConfigId && 0 !== this.EntityConfigId && (this.yIf = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiScanItemWhileListIds().includes(this.EntityConfigId))
    }
    OnUpdate(e) {
        super.OnUpdate(e), 1 === this.MapType && this.fMf()
    }
    Qvm() {
        var e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiMapMarkById(this.GetHonamiMarkCategory());
        e && (this.IconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.MarkIconResourceId)), this.InnerView?.OnIconPathChanged(this.IconPath)
    }
    GetTitleText() {
        var e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiMapMarkById(this.GetHonamiMarkCategory());
        return e ? ConfigManager_1.ConfigManager.MapConfig.GetLocalText(e.Name) : ""
    }
    GetMultiMapId() {
        var e;
        return void 0 !== this.EntityConfigId && 0 !== this.EntityConfigId && this.yIf && (e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiScanItemWhiteListConfigByEntityConfigId(this.EntityConfigId)) ? e.MultiMapId : 0
    }
    LocateInGround() {
        return 0 === this.GetMultiMapId()
    }
    GetDescriptionText() {
        var e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiMapMarkById(this.GetHonamiMarkCategory());
        return e ? e.Description : ""
    }
    GetHonamiMarkCategory() {
        var e = this.ServerMarkInfo,
            e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e.EntityConfigId);
        if (e) {
            e = (0, IComponent_1.getComponent)(e.ComponentsData, "BaseInfoComponent")?.Category?.HonamiStoryMapMarkType;
            if (void 0 !== e) return e
        }
        return 1
    }
    yn_() {
        var e = this.ServerMarkInfo;
        this.MarkItemEntity.GamePlay.GamePlayState = e.ServerMarkState === Protocol_1.Aki.Protocol.Tom.Proto_MarkComplete ? 2 : 0
    }
    fMf() {
        this.IsSelectThisFloor = this.GetIsSelectThisFloor()
    }
    ECf() {
        this.fMf(), this.InnerView?.OnIconPathChanged(this.IconPath)
    }
}
exports.HonamiScanItemMarkItem = HonamiScanItemMarkItem;
//# sourceMappingURL=HonamiScanItemMarkItem.js.map