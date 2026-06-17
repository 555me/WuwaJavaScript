"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SevenHillsStageItem = void 0;
const UE = require("ue"),
    LongShanStageById_1 = require("../../../../../../../Core/Define/ConfigQuery/LongShanStageById"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../../../LevelGamePlay/LevelGeneralCommons"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    SkipTaskManager_1 = require("../../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class SevenHillsStageItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xOe = 0, this.ActivityData = void 0, this.TDe = void 0, this
            .OnClickStageItem = void 0, this.mz1 = () => {
                var e = !this.ActivityData.IsStageUnlock(this.xOe),
                    i = (this.GetItem(8)
                        ?.SetUIActive(e), this.ActivityData.IsStageReachOpenTime(this.xOe)),
                    i = (this.GetButton(9)
                        ?.RootUIComp.SetUIActive(e && i), this.GetItem(11)
                        ?.SetUIActive(e && !i), this.ActivityData.GetProgress(this.xOe)),
                    t = 100 === i,
                    i = (this.GetText(7)
                        ?.SetText(i + "%"), this.GetItem(3)
                        ?.SetUIActive(t), e || t);
                this.GetText(6)
                    .useChangeColor = i, this.GetText(7)
                    .useChangeColor = i, this.GetSprite(5)
                    .useChangeColor = i, this.GetItem(4)
                    ?.SetUIActive(this.ActivityData.CheckStageRed(this.xOe))
            }, this.fz1 = e => {
                e === this.ActivityData?.Id && this.mz1()
            }, this.Tu1 = () => {
                var e;
                this.ActivityData?.IsStageReachOpenTime(this.xOe) && (e = LongShanStageById_1
                    .configLongShanStageById.GetConfig(this.xOe), SkipTaskManager_1.SkipTaskManager
                    .RunByConfigId(e.JumpId))
            }, this.gz1 = () => {
                this.ActivityData.IsStageUnlock(this.xOe) && this.OnClickStageItem?.(this.xOe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIText],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.gz1],
            [9, this.Tu1]
        ]
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.fz1), this
        .kot()
    }
    kot() {
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.o3i()
        }, 1e3)
    }
    Refresh(e, i, t) {
        this.xOe = e;
        e = LongShanStageById_1.configLongShanStageById.GetConfig(this.xOe);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Title), this.SetTextureByPath(e.Picture, this
                .GetTexture(1)), this.SetSpriteByPath(e.RomeNumSprite, this.GetSprite(2), !1), this.mz1(), this
            .beu()
    }
    beu() {
        var e, i;
        !this.ActivityData.IsStageUnlock(this.xOe) ? this.ActivityData.IsStageReachOpenTime(this.xOe) ? (i =
            LongShanStageById_1.configLongShanStageById.GetConfig(this.xOe), i = LevelGeneralCommons_1
            .LevelGeneralCommons.GetConditionGroupHintText(i.OpenConditionId), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(10), i)) : (i = this.ActivityData?.GetStageInfoByIdIncludeLock(
                this.xOe), i = Number(MathUtils_1.MathUtils.LongToBigInt(i.Pps)) / 1e3, e = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew("QiqiuTheme_UnlockTime"), i = ModelManager_1.ModelManager
            .ActivityModel.GetRemainTimeText(i, e) ?? "", this.GetText(10)
            ?.SetText(i)) : (this.mz1(), this.xHe())
    }
    o3i() {
        this.beu()
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.fz1), this
            .xHe()
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
}
exports.SevenHillsStageItem = SevenHillsStageItem;
//# sourceMappingURL=SevenHillsStageItem.js.map
