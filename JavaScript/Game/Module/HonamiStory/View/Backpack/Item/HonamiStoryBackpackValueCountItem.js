"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryBackpackInsteadItem = exports.HonamiStoryBackpackValueCountItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil");
class HonamiStoryBackpackValueCountItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Vhm = !1, this.jhm = () => {
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                ?.SetLogicState(0)
        }, this.EXu = () => {
            var t = 1 === this.GetExtendToggle(3)
                .GetToggleState();
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                ?.DoSellToAll(t, 2)
        }, this.hdf = () => {
            var t = 1 === this.GetExtendToggle(5)
                .GetToggleState();
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                ?.DoSellToAll(t, 1, 1)
        }, this.ldf = () => {
            var t = 1 === this.GetExtendToggle(6)
                .GetToggleState();
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                ?.DoSellToAll(t, 1, 2)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIExtendToggle],
            [4, UE.UIText],
            [5, UE.UIExtendToggle],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jhm],
            [3, this.EXu],
            [5, this.hdf],
            [6, this.ldf]
        ]
    }
    OnStart() {
        this.Vhm = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
        var t = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId,
            t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(t),
            t = this.Vhm ? t.InnerItemId : t.OutCoinItemId,
            t = (this.SetItemIcon(this.GetTexture(1), t), this.GetItem(7)
                .SetUIActive(!this.Vhm), this.GetButton(0)
                .RootUIComp.SetUIActive(!this.Vhm), this.Vhm ? "HonamiStory_SellValue_Inner" :
                "HonamiStory_SellValue_Outer");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t)
    }
    SetVisible(t) {
        this.SetUiActive(t), !this.Vhm && t && (this.GetExtendToggle(3)
            .SetToggleState(0), this.GetExtendToggle(5)
            .SetToggleState(0), this.GetExtendToggle(6)
            .SetToggleState(0))
    }
    SetValue(t) {
        t < 0 && Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77,
                "Controller value calculate Error"), this.GetText(2)
            ?.SetText(HonamiStoryUtil_1.HonamiStoryUtil.GetPriceNumFormat(t))
    }
    RefreshInGame() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2),
            t = "" + HonamiStoryUtil_1.HonamiStoryUtil.GetPriceNumFormat(t.GetTotalValue());
        this.GetText(2)
            ?.SetText(t)
    }
}
exports.HonamiStoryBackpackValueCountItem = HonamiStoryBackpackValueCountItem;
class HonamiStoryBackpackInsteadItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.jhm = () => {
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                ?.SetLogicState(0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jhm]
        ]
    }
    OnStart() {
        var t = this.GetText(3);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "HonamiStory_ChooseSlot")
    }
    SetVisible(t) {
        var e;
        this.SetUiActive(t), t && (e = (t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                .GetInsteadItem())
            .GetQualityConfig(), this.SetSpriteByPath(e.GridBg, this.GetSprite(1), !1), this
            .SetTextureByPath(t.GetIconTexture(), this.GetTexture(2)))
    }
}
exports.HonamiStoryBackpackInsteadItem = HonamiStoryBackpackInsteadItem;
//# sourceMappingURL=HonamiStoryBackpackValueCountItem.js.map
