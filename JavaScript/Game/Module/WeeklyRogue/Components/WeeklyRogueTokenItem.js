"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueTokenItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeeklyRogueTagItem_1 = require("./WeeklyRogueTagItem");
class WeeklyRogueTokenItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ESc = void 0, this.Pe = void 0, this.Mne = 0, this.OnSelectedChange = void 0,
            this.eTt = () => {
                var e = 1 === this.GetExtendToggle(4)
                    .GetToggleState() ? this.GridIndex : void 0;
                this.OnSelectedChange?.(e)
            }, this.iV_ = () => {
                var e;
                0 !== this.Mne && ((e = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(
                        this.Mne)) ? 0 === ModelManager_1.ModelManager.WeeklyRogueModel?.DescMode ?
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.BuffDescSimple) : LguiUtil_1
                    .LguiUtil.SetLocalTextNew(this.GetText(3), e.BuffDesc, ...e.BuffDescParam) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("WeeklyRogue", 34, "刷新周常肉鸽信物格子失败，找不到对应的配置", [
                        "ConfigId", this.Mne
                    ]))
            }, this.X9u = () => {
                return new WeeklyRogueTagItem_1.WeeklyRogueTagItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIExtendToggle],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.eTt]
        ]
    }
    OnStart() {
        this.ESc = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.X9u), this.GetItem(11)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueDescModeChange, this.iV_)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueDescModeChange, this.iV_)
    }
    Refresh(e, t, i) {
        this.Pe = e, this.UpdateByConfigId(e.v9n), this.GetItem(11)
            .SetUIActive(e.S9u)
    }
    OnSelected(e) {
        this.GetExtendToggle(4)
            .SetToggleState(1), ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry = this.Pe
    }
    OnDeselected(e) {
        this.GetExtendToggle(4)
            .SetToggleState(0), ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry = void 0
    }
    UpdateByConfigId(e) {
        this.Mne = e;
        var t, i = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e);
        i ? (this.GetItem(5)
                .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.BuffName), 0 ===
                ModelManager_1.ModelManager.WeeklyRogueModel?.DescMode ? LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(3), i.BuffDescSimple) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i
                    .BuffDesc, ...i.BuffDescParam), this.SetTextureByPath(i.BuffIcon, this.GetTexture(1)), (t =
                    ConfigManager_1.ConfigManager.WeeklyRogueConfig?.GetRogueWeeklyQualityConfig(i.Quality)) &&
                this.SetTextureByPath(t.TokenBgNew, this.GetTexture(0)), this.GetSprite(6)
                .SetColor(UE.Color.FromHex(t.TokenColor)), this.GetItem(7)
                .SetUIActive(6 === i.Quality), this.GetItem(8)
                .SetUIActive(5 === i.Quality), this.ESc.RefreshByData(ModelManager_1.ModelManager
                    .WeeklyRogueModel.GetRogueWeeklyBuffTagIdList(e))) : Log_1.Log.CheckError() && Log_1.Log
            .Error("WeeklyRogue", 34, "刷新周常肉鸽信物格子失败，找不到对应的配置", ["ConfigId", e])
    }
    SetInteractive(e) {
        this.GetExtendToggle(4)
            .SetSelfInteractive(e)
    }
}
exports.WeeklyRogueTokenItem = WeeklyRogueTokenItem;
//# sourceMappingURL=WeeklyRogueTokenItem.js.map
