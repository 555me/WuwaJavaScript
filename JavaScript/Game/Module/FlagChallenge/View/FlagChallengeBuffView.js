"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils"),
    FlagChallengeBuffAddPanel_1 = require("./FlagChallengeBuffAddPanel"),
    FlagChallengeBuffInfoPanel_1 = require("./FlagChallengeBuffInfoPanel"),
    FlagChallengeBuffItem_1 = require("./FlagChallengeBuffItem"),
    FlagChallengeLevelInfoItem_1 = require("./FlagChallengeLevelInfoItem");
class FlagChallengeBuffView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LOe = void 0, this.OpenParam = void 0, this.EaC = void 0, this.shC = void 0,
            this.zJa = void 0, this.mzg = void 0, this.jaC = void 0, this.mIC = void 0, this.Yal = [], this
            .lnt = new Map, this.lPe = () => {
                this.CloseMe()
            }, this._ti = () => {
                var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetBuffHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.o_c = e => {
                this.DJ1(e), this.mzg.RefreshView(e), this.Yal.forEach(e => {
                        e.UpdateToggleState()
                    }), ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
                    .SetBuffNewlyUnlockedState(e.Id, !1)
            }, this.gIC = () => {
                this.mIC.SetActive(!0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIArtText],
            [8, UE.UIArtText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIScrollViewWithScrollbarComponent],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIText]
        ], this.BtnBindInfo = [
            [9, this.gIC]
        ]
    }
    async OnBeforeStartAsync() {
        this.LOe = this.OpenParam.ActivityId;
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe),
            i = (e.SetBuffNewlyUnlocked(!1), ModelManager_1.ModelManager.FlagChallengeModel.GetTotalLevel(this
                .LOe)),
            e = (this.EaC = e.GetBuffDataList(), this.EaC.find(e => e.Id === this.OpenParam.BuffId) ?? e
                .GetBuffDataByLevel(i)),
            i = (this.DJ1(e), this.GetItem(5)
                .SetUIActive(!1), this.GetItem(6)
                .SetUIActive(!1), this.GetSprite(2)
                .SetUIActive(!1), this.GetSprite(3)
                .SetUIActive(!1), this.GetItem(10)
                .SetUIActive(!1), ModelManager_1.ModelManager.FlagChallengeModel.GetAllRoleAttrAddDesc(this.LOe)
                ),
            e = (this.GetText(14)
                .SetText(i), this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.zJa
                .SetCloseCallBack(this.lPe), ConfigManager_1.ConfigManager.FlagChallengeConfig.GetBuffHelpId());
        e ? (this.zJa.SetHelpBtnActive(!0), this.zJa.SetHelpCallBack(this._ti)) : this.zJa.SetHelpBtnActive(!1),
            this.mzg = new FlagChallengeBuffInfoPanel_1.FlagChallengeBuffInfoPanel, await this.mzg
            .CreateByActorAsync(this.GetItem(1)
                .GetOwner()), await this.BJ1(), this.jaC = new FlagChallengeLevelInfoItem_1
            .FlagChallengeLevelInfoItem(this.LOe), await this.jaC.CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner()), this.mIC = new FlagChallengeBuffAddPanel_1.FlagChallengeBuffAddPanel(this.LOe),
            await this.mIC.CreateByActorAsync(this.GetItem(15)
                .GetOwner())
    }
    OnBeforeShow() {
        this.Og();
        const e = this.GetScrollViewWithScrollbar(13);
        e.OnLateUpdate.Bind(() => {
            TimerSystem_1.TimerSystem.Next(this.ahC.bind(this)), e?.OnLateUpdate.Unbind()
        })
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .ClearBuffNewlyUnlocked()
    }
    async BJ1() {
        const s = [],
            a = this.GetItem(4),
            h = this.GetItem(5),
            r = this.GetItem(6);
        this.EaC.forEach((e, i) => {
            var i = i % 2 == 0 ? h : r,
                i = LguiUtil_1.LguiUtil.CopyItem(i, a),
                t = new FlagChallengeBuffItem_1.FlagChallengeBuffItem(e);
            s.push(t.CreateThenShowByActorAsync(i.GetOwner())), t.SetClickCallback(this.o_c), this.Yal
                .push(t), this.lnt.set(e.Id, t)
        }), await Promise.all(s)
    }
    Og() {
        this.Yal.forEach(e => {
                e.RefreshView()
            }), this.shC ? (this.mzg.RefreshView(this.shC), this.mzg.SetUiActive(!0)) : this.mzg.SetUiActive(!
            1), this.jaC.RefreshView();
        var e = this.EaC.filter(e => e.IsActiveOrTempActive())
            .length;
        this.GetArtText(7)
            .SetText(e.toString()), this.GetArtText(8)
            .SetText(this.EaC.length.toString()), this.MgC()
    }
    MgC() {
        var e, i = this.GetText(18);
        FlagChallengeUtils_1.FlagChallengeUtils.IsInFlagChallengeDungeon() ? (i.SetUIActive(!0), e =
            ModelManager_1.ModelManager.FlagChallengeBattleModel.GetBoxLevel(), LguiUtil_1.LguiUtil
            .SetLocalTextNew(i, "Morale_32_Buff_ChestLv", e)) : i.SetUIActive(!1)
    }
    ahC() {
        this.IsDestroyOrDestroying || (this.hhC(), this.lhC())
    }
    hhC(e, i) {
        var t, s, a, h, r = this.GetSprite(2),
            l = r?.GetWidth() ?? 0;
        l <= 0 || (e = e ?? ModelManager_1.ModelManager.FlagChallengeModel.GetCalculatedLevel(this.LOe), t =
            this.GetLevelProgress(e), r?.SetFillAmount(t), r?.SetUIActive(!0), i = 0 < (r = i ??
                ModelManager_1.ModelManager.FlagChallengeModel.GetTempLevel(this.LOe)) || t < 1, (h = this
                .GetSprite(3))
            ?.SetUIActive(i), i && (h?.SetStretchLeft(i = l * t), a = this.GetLevelProgress(s = e + r), h
                ?.SetStretchRight(h = l * (1 - a)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                "FlagChallenge", 97, "更新等级进度信息", ["总宽度", l], ["士气等级", e], ["士气等级进度", t], ["临时士气等级", r], [
                    "临时士气等级左间距", i
                ], ["临时士气等级右间距", h], ["总等级", s], ["总等级进度", a]))
    }
    GetLevelProgress(e) {
        var i = 2 * this.Yal.length - 1,
            t = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .GetBuffDataByLevel(e),
            s = Math.max(t.GetStartLevel() - 1, 0),
            a = 0 < t.GetIndex() ? 2 : 1,
            s = (e - s) / (t.GetEndLevel() - s) * a,
            a = Math.max(2 * t.GetIndex() - 1, 0),
            i = (a + s) / i;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "根据等级计算进度比", ["等级", e], ["进度", i],
            ["阶段Id", t.Id], ["阶段索引", t.GetIndex()], ["阶段开始等级", t.GetStartLevel()], ["阶段结束等级", t
            .GetEndLevel()], ["阶段进度", s], ["阶段前进度", a]), i
    }
    lhC() {
        var e, i, t;
        this.shC && (e = Math.max(0, this.shC.GetIndex() - 2), e = this.Yal[e]) && (i = this
            .GetScrollViewWithScrollbar(13), t = (0, puerts_1.$ref)(new UE.Vector2D(i.ContentUIItem
                .RelativeLocation)), i.ScrollToLeft(t, e.GetRootItem()))
    }
    DJ1(e) {
        this.shC = e, this.OJ1()
    }
    OJ1() {
        this.EaC.forEach(e => {
            e.IsSelected = e.Id === this.shC?.Id
        })
    }
}
exports.FlagChallengeBuffView = FlagChallengeBuffView;
//# sourceMappingURL=FlagChallengeBuffView.js.map
