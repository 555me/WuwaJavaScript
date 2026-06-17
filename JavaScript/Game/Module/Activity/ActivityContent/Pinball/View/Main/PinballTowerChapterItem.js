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
        super(...arguments), this.OnClickTowerBack = void 0, this.OnPointerEnterChapterBack = void 0, this.Hea =
            void 0, this.qvp = void 0, this.vxc = void 0, this.dQa = [], this.kNC = () => {
                var e, t;
                this.vxc && 0 !== this.dQa.length && (-1 === (t = this.smp(this.vxc.ChapterId)) ? (e =
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Pinball_Main_ChapterTips01"),
                    e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.vxc.UnlockTime,
                        e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(
                        e)) : 0 === t ? (e = ConfigManager_1.ConfigManager.PinballConfig
                    .GetPinballChapterConfigById(this.vxc.PreChapterId), t = MultiTextLang_1
                    .configMultiTextLang.GetLocalTextNew(e.Name), ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Pinball_Level_UnlockInfo", t)) : (this
                    .SetRedDotVisible(!1), this.OnClickTowerBack?.(this.vxc, this.dQa)))
            }, this.ki1 = () => {
                var e, t;
                this.vxc && (e = this.vxc.ChapterId, !(t = ConfigManager_1.ConfigManager.PinballConfig
                        .GetPinballChapterConfigById(e)) || StringUtils_1.StringUtils.IsBlank(t.PlanetBg) ||
                    StringUtils_1.StringUtils.IsBlank(t.PlanetMaskBg) || this.OnPointerEnterChapterBack?.(t
                        .PlanetBg, t.PlanetMaskBg, e))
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
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kNC]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.GetText(6)
            .GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass());
        this.qvp = e, this.GetButton(0)
            .OnPointEnterCallBack.Bind(this.ki1)
    }
    OnBeforeDestroy() {
        this.GetButton(0)
            .OnPointEnterCallBack.Unbind()
    }
    GetChapterButtonUiItem() {
        var e = this.GetButton(0);
        if (e) return e.GetOwner()
            ?.GetUIItem()
    }
    smp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetChapterLockStatus(e)
    }
    Refresh(e, t = !1) {
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId),
            r = 1 !== this.smp(e.ChapterId),
            s = (this.GetItem(4)
                .SetUIActive(t || r), this.GetTexture(2)),
            a = this.GetTexture(3),
            n = (s?.SetIsGray(t || r), a?.SetIsGray(t || r), []),
            o = ModelManager_1.ModelManager.PinballModel.ActivityData;
        let l = 0;
        for (const u of e.LevelIds) {
            var h = o.GetLevelData(u);
            n.push(h), 2 !== h.PassStatus && l++
        }
        this.SetRedDotVisible(o.HasNewChapterRedDot(e.ChapterId)), this.GetArtText(5)
            .SetText(l.toString());
        s = this.GetText(6);
        LguiUtil_1.LguiUtil.SetLocalTextNew(s, i.Name), s.outlineColor = UE.Color.FromHex(i.OutlineColor), this
            .qvp?.SetOutlineColor(UE.Color.FromHex(i.ExOutlineColor)), this.vxc = e, this.dQa = n
    }
    SetGray(e) {
        var t = this.GetTexture(2),
            i = this.GetTexture(3);
        t?.SetIsGray(e), i?.SetIsGray(e)
    }
    SetRedDotVisible(e) {
        this.GetItem(7)
            ?.SetUIActive(e)
    }
    async PlayUnlockTweenAsync() {
        await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
}
exports.PinballTowerChapterItem = PinballTowerChapterItem;
//# sourceMappingURL=PinballTowerChapterItem.js.map
