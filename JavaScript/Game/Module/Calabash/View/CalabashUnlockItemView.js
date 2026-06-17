"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashUnlockItemView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    GameModeController_1 = require("../../../World/Controller/GameModeController"),
    SimpleGenericLayout_1 = require("../../Util/Layout/SimpleGenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CalabashController_1 = require("../CalabashController"),
    VisionGridItem_1 = require("../VisionGridItem");
class CalabashUnlockItemView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.GMt = 0, this.NMt = void 0, this.OMt = void 0, this.kMt = new CustomPromise_1
            .CustomPromise, this.sft = void 0, this.$be = void 0, this.FMt = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "跳转到鸣域终端收集页签", ["目标幻象Id", this.OMt
                        .MonsterId
                    ]), this.CloseViewOrShowNextData(), CalabashController_1.CalabashController
                    .JumpToCalabashCollectTabView(this.OMt.MonsterId)
            }
    }
    get UnlockTipsList() {
        return this.NMt.IsUnlockMonster ? ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList :
            ModelManager_1.ModelManager.PhantomBattleModel.QualityUnlockTipsList
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UILayoutBase],
            [8, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.FMt]
        ]
    }
    OnBeforeCreate() {
        this.NMt = this.OpenParam
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.jmi(), this._cu()])
    }
    OnStart() {
        this.$be = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetLayoutBase(7)), this.GetButton(4)
            .RootUIComp.SetRaycastTarget(!GameModeController_1.GameModeController.IsInInstance()), this.GetText(
                5)
            .SetUIActive(!GameModeController_1.GameModeController.IsInInstance())
    }
    OnBeforeShow() {
        this.Og()
    }
    Refresh() {
        this.NMt = this.UnlockTipsList.shift(), this.Og()
    }
    async jmi() {
        this.sft = new VisionGridItem_1.VisionGridItem, await this.sft.CreateThenShowByActorAsync(this.GetItem(
                0)
            .GetOwner())
    }
    async _cu() {
        TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.kMt.SetResult(!0)
        }, ConfigManager_1.ConfigManager.CalabashConfig.DelayTime), await this.kMt.Promise
    }
    Og() {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(this.NMt.MonsterItemId),
            e = (this.OMt = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(e
                .MonsterId), ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(this.OMt
                .MonsterInfoId));
        this.GMt = ConfigManager_1.ConfigManager.CalabashConfig.MaxTipCd, this.GetText(1)
            .ShowTextNew(e.Name), this.mXC(), this.aqe(), this.gXC(), this.UR1(), this.Pqe()
    }
    mXC() {
        this.sft.RefreshByData(this.NMt.MonsterItemId)
    }
    aqe() {
        var e = 0 === this.NMt.UnlockQuality;
        this.$be?.SetActive(e), e && this.$be?.RebuildLayout(this.NMt.UnlockQuality)
    }
    UR1() {
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityConfig(this.NMt.UnlockQuality);
        this.SetTextureByPath(e.TextureVisionQuailtyBg, this.GetTexture(3)), this.SetTextureByPath(e
            .TextureVisionQuailtyFlow, this.GetTexture(8))
    }
    gXC() {
        var e;
        this.NMt.IsUnlockMonster ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "New_Echo_Unlocked") : (
            e = 0 === this.NMt.UnlockQuality ? "UnLockNewVisionQuality" : "UnLockNewVisionSkin", LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(6), e))
    }
    Pqe() {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomInstanceByItemId(this.NMt
            .MonsterItemId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.GetPhantomSkillInfoByLevel()
            .SimplyDescription)
    }
    CloseViewOrShowNextData() {
        0 < this.UnlockTipsList.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "刷新下个声骸数据"),
            this.Refresh()) : this.CloseMe()
    }
    OnTick(e) {
        this.GMt <= 0 || (this.GMt -= e, this.GMt <= 0 && this.CloseViewOrShowNextData())
    }
}
exports.CalabashUnlockItemView = CalabashUnlockItemView;
//# sourceMappingURL=CalabashUnlockItemView.js.map
