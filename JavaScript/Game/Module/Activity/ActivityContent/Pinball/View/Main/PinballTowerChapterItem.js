"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballTowerChapterItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballTowerChapterItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickTowerBack = void 0, this.OnPointerEnterChapterBack = void 0, this.Hea = void 0, this.ctp = void 0, this.vxc = void 0, this.dQa = [], this.fkC = () => {
            var e, i;
            this.vxc && 0 !== this.dQa.length && (-1 === (e = this.dtp(this.vxc.ChapterId)) ? (i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Pinball_Main_ChapterTips01"), i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.vxc.UnlockTime, i), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(i)) : 0 === e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Pinball_Main_ChapterTips02") : this.OnClickTowerBack?.(this.vxc, this.dQa))
        }, this.ki1 = () => {
            var e;
            this.vxc && (e = this.vxc.ChapterId, !(e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e)) || StringUtils_1.StringUtils.IsBlank(e.PlanetBg) || StringUtils_1.StringUtils.IsBlank(e.PlanetMaskBg) || this.OnPointerEnterChapterBack?.(e.PlanetBg, e.PlanetMaskBg))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIArtText],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.fkC]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.GetText(6).GetOwner().GetComponentByClass(UE.UIEffectOutline.StaticClass());
        this.ctp = e, this.GetButton(0).OnPointEnterCallBack.Bind(this.ki1)
    }
    OnBeforeDestroy() {
        this.GetButton(0).OnPointEnterCallBack.Unbind()
    }
    dtp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetChapterLockStatus(e)
    }
    Refresh(e, i = !1) {
        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId),
            r = 1 !== this.dtp(e.ChapterId),
            s = (this.GetItem(4).SetUIActive(i || r), this.GetTexture(2)),
            a = this.GetTexture(3),
            n = (s?.SetIsGray(i || r), a?.SetIsGray(i || r), []),
            o = ModelManager_1.ModelManager.PinballModel.ActivityData;
        let l = 0;
        for (const u of e.LevelIds) {
            var h = o.GetLevelData(u);
            n.push(h), 2 !== h.PassStatus && l++
        }
        this.GetArtText(5).SetText(l.toString());
        s = this.GetText(6);
        LguiUtil_1.LguiUtil.SetLocalTextNew(s, t.Name), s.outlineColor = UE.Color.FromHex(t.OutlineColor), this.ctp?.SetOutlineColor(UE.Color.FromHex(t.ExOutlineColor)), this.vxc = e, this.dQa = n
    }
    SetGray(e) {
        var i = this.GetTexture(2),
            t = this.GetTexture(3);
        i?.SetIsGray(e), t?.SetIsGray(e)
    }
    async PlayUnlockTweenAsync() {
        await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
}
exports.PinballTowerChapterItem = PinballTowerChapterItem;
//# sourceMappingURL=PinballTowerChapterItem.js.map