"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RealmBetweenPhantomTaskView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityRealmBetweenDefine_1 = require("../ActivityRealmBetweenDefine"),
    CLICK_COOLDOWN_MS = 3e3;
class RealmBetweenPhantomTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.jHm = void 0, this.Otl = void 0, this.LevelSequencePlayer =
            void 0, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.CNe.LocalConfig.HelpId)
            }, this.oWi = () => new RealmBetweenPhantomCardItem(this.CNe)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        this.CNe = this.OpenParam, this.jHm = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(2), this.oWi), this.Otl = new PopupCaptionItem_1.PopupCaptionItem,
            this.Otl.SetHelpCallBack(this.pcr), await this.Otl.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.Otl.SetCloseCallBack(() => {
                this.CloseMe()
            }), await this.Refresh()
    }
    async Refresh() {
        var e, t, i = this.CNe.PhantomDataMap,
            r = new Array;
        let [s, o] = [0, 0], a = -1;
        for ([e, t] of i.entries()) {
            r.push(e);
            var n = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetPhantomConfig(e),
                n = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(n.UnLockReward)[0][
                    1
                ];
            t && (-1 === a && this.CNe.GetPhantomNewUnlockState(e) && (a = e), s += n), o += n
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RealmBetweenPhantomGain_Progress", s, o),
            await this.jHm.RefreshByDataAsync(r.sort((e, t) => e - t)), this.jHm.GetGenericLayout()
            .PlayGridAnim();
        i = r.sort((e, t) => e - t)
            .indexOf(a); - 1 !== i && this.Gzf(i)
    }
    Gzf(i) {
        const r = this.jHm.GetItemByIndex(Math.max(i, 0));
        r && this.jHm.BindLateUpdate(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                var e = this.GetScrollViewWithScrollbar(2),
                    t = Math.floor(this.jHm.ScrollWidth / r.Width / 2),
                    t = this.jHm.GetItemByIndex(Math.max(i - t, 0));
                e.ScrollToLeft((0, puerts_1.$ref)(new UE.Vector2D(e.ContentUIItem
                    .RelativeLocation)), t)
            }), this.jHm.UnBindLateUpdate()
        })
    }
}
exports.RealmBetweenPhantomTaskView = RealmBetweenPhantomTaskView;
class RealmBetweenPhantomCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(e) {
        super(), this.ActivityData = e, this.PhantomId = 0, this.jbe = () => {
            var e = Time_1.Time.SystemNow;
            e - RealmBetweenPhantomCardItem.Fzf < CLICK_COOLDOWN_MS || (RealmBetweenPhantomCardItem.Fzf = e,
                (e = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetPhantomConfig(this
                    .PhantomId)) && (ControllerHolder_1.ControllerHolder.GameModeController
                    .IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController
                    .ShowPromptByCode("DungeonDetection") : (ModelManager_1.ModelManager
                        .AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1
                        .ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki
                            .Protocol.r8n.Proto_NormalMonster, [], e.MonsterInfoId))))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(e, t, i) {
        this.PhantomId = e;
        var r, s = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetPhantomConfig(this.PhantomId),
            o = this.ActivityData.PhantomDataMap.get(e),
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomItemConfigListByMonsterId(e)
            ?.[0];
        e && (r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e.SkillId), this
                .SetTextureByPath(r.BattleViewIcon, this.GetTexture(5)), this.Aqe(e.Rarity)), this.GetItem(1)
            .SetUIActive(!o), this.GetItem(2)
            .SetUIActive(o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), s.Name), this.GetText(6)
            ?.SetColor(UE.Color.FromHex(o ? "#2B2D2E" : "#515155")), this.SetTextureShowUntilLoaded(s
                .TexPhantom, this.GetTexture(4)), o && this.dVl()
    }
    Aqe(e) {
        var e = ActivityRealmBetweenDefine_1.realmBetweenMonsterTexture[e];
        e && (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.SetTextureByPath(e,
            this.GetTexture(3))
    }
    dVl() {
        this.ActivityData.SaveFirstCheckRedDotState(4, this.PhantomId)
    }
}
RealmBetweenPhantomCardItem.Fzf = 0;
//# sourceMappingURL=RealmBetweenPhantomTaskView.js.map
