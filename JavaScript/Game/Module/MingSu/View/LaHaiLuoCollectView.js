"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LaHaiLuoCollectView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MingSuController_1 = require("../MingSuController"),
    MingSuDefine_1 = require("../MingSuDefine"),
    CollectItemViewBase_1 = require("./CollectItemViewBase"),
    CollectSmallItemGrid_1 = require("./CollectSmallItemGrid");
class LaHaiLuoCollectView extends CollectItemViewBase_1.CollectItemViewBase {
    constructor() {
        super(...arguments), this.aPi = 0, this.Nbi = void 0, this.GAr = void 0, this.Kbi = !1, this.IAm =
            void 0, this.TAm = new Map([
                [MingSuDefine_1.LAHAILUOSHENGXIA_POOL_CONFIG_ID, "NpcSystemBackground_10132_Title"],
                [MingSuDefine_1.RILINGCOLLECT_POOL_CONFIG_ID, "NpcSystemBackground_10133_Title"]
            ]), this.d2t = () => {
                var i = new CollectSmallItemGrid_1.CollectSmallItemGrid;
                return i.BindOnExtendToggleRelease(this.Qbi), i.BindOnCanExecuteChange(() => !1), i
            }, this.Qbi = i => {
                i.MediumItemGrid.IsHover && (i = i.Data, ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(i.ItemInfo.Id))
            }, this.EVt = () => {
                this.CurrentShowLevel--, this.bl()
            }, this.IVt = () => {
                this.CurrentShowLevel++, this.bl()
            }, this.ZWi = () => {
                var i;
                this.Kbi ? Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58,
                        "[CollectionItemDisplay]当点击交付按钮时，在播放等级提升动画，不做任何响应", ["PoolConfigId", this.PoolConfigId]
                        ) : (i = this.IAm.GetTargetDragonPoolLevelById(this.PoolConfigId), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("NPC", 58, "[CollectionItemDisplay]当点击交付按钮时", [
                            "CurrentShowLevel", this.CurrentShowLevel
                        ], ["dragonPoolLevel", i], ["PoolConfigId", this.PoolConfigId]), this
                        .CurrentShowLevel === i + 1 ? this.IAm.CheckUp(this.PoolConfigId) ? (this.IAm
                            .MingSuLastLevel = this.IAm.GetTargetDragonPoolLevelById(this.PoolConfigId), this
                            .IAm.CanLevelUp(this.PoolConfigId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "NPC", 58,
                                "[CollectionItemDisplay]提交声匣之后，等级提升会播放等级提升Sequence，IsInLevelUpDisplay设置为true"
                                ), this.Kbi = !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58,
                                "[CollectionItemDisplay]提交声匣之后，隐藏界面并发送给服务端", ["PoolConfigId", this.PoolConfigId]
                                ), MingSuController_1.MingSuController.SendHandInMingSuRequest(this
                                .PoolConfigId)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58,
                                "[CollectionItemDisplay]当点击交付按钮时,当前经验无法升级，不会播放提交道具表现"), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.OnSubmitItemFail)) : this.NAr())
            }, this.tqi = () => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this
                    .CollectItemConfigId)
            }, this.Vgt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UITexture],
            [15, UE.UITexture],
            [16, UE.UIText],
            [17, UE.UISprite],
            [18, UE.UISprite],
            [19, UE.UIItem],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.EVt],
            [1, this.IVt],
            [7, this.ZWi],
            [11, this.tqi],
            [12, this.Vgt]
        ]
    }
    OnBegined() {
        this.Nbi = new GenericLayout_1.GenericLayout(this.GetItem(5)
                .GetOwner()
                .GetComponentByClass(UE.UILayoutBase.StaticClass()), this.d2t), this.GAr = this.GetSprite(2),
            this.IAm = ModelManager_1.ModelManager.MingSuModel;
        var i = this.GetText(16),
            t = this.TAm.get(this.PoolConfigId);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(i, t), this.GetItem(19)
            .SetUIActive(this.PoolConfigId === MingSuDefine_1.LAHAILUOSHENGXIA_POOL_CONFIG_ID), this.GetItem(20)
            .SetUIActive(this.PoolConfigId === MingSuDefine_1.RILINGCOLLECT_POOL_CONFIG_ID);
        let e = "",
            s = "";
        this.PoolConfigId === MingSuDefine_1.LAHAILUOSHENGXIA_POOL_CONFIG_ID ? (e = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath("ShengXiaIcon"), s = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath("ShengXiaIcon2")) : this.PoolConfigId ===
            MingSuDefine_1.RILINGCOLLECT_POOL_CONFIG_ID && (e = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("RiLingIcon"), s = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("RiLingIcon2")), this.SetSpriteByPath(e, this.GetSprite(17), !1), this
            .SetSpriteByPath(s, this.GetSprite(18), !1), this.bl()
    }
    OnEnded() {
        this.Nbi = void 0, this.GAr = void 0, this.IAm = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnExitNpcInteract)
    }
    OnUpdateDragonPoolView() {
        this.NAr()
    }
    OnSubmitItemLevelUp() {
        this.SetActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, !0)
    }
    OnSubmitItemLevelMax() {
        this.SetActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, !0)
    }
    OnLevelUpSequenceFinished() {
        this.SetActive(!0), this.Kbi = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .HangPlotViewHud, !1)
    }
    OnLevelMaxSequenceFinished() {
        this.CloseMe()
    }
    OnSubmitItemLevelUpSequencePlayFail() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58,
                "[CollectionItemDisplay]当交付等级提升Sequence播放失败时，重新显示提交道具界面"), this.Kbi = !1, this.SetActive(!0),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, !1)
    }
    OnCollectItemCountChanged(i) {
        this.Jbi()
    }
    OnCloseRewardView() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[CollectionItemDisplay]当关闭了交付奖励结算界面时，重新显示提交道具界面"),
            this.Kbi = !1, this.SetActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .HangPlotViewHud, !1)
    }
    NAr() {
        var i = this.IAm.GetTargetDragonPoolMaxLevelById(this.PoolConfigId),
            t = this.IAm.GetTargetDragonPoolLevelById(this.PoolConfigId);
        this.CurrentShowLevel = Math.min(i, t + 1), this.bl()
    }
    bl() {
        this.oqi(this.CurrentShowLevel), this.rqi(), this.K0i(), this.jqe(), this.B5t(), this.M3e(), this.Jbi(),
            this.BOt()
    }
    BOt() {
        var i = this.GetTexture(14),
            t = this.GetTexture(15),
            e = ConfigManager_1.ConfigManager.CollectItemConfig.GetDragonPoolConfigById(this.PoolConfigId),
            e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e.CoreId);
        e && (this.SetTextureShowUntilLoaded(e.IconSmall, i), this.SetTextureShowUntilLoaded(e.IconSmall, t))
    }
    oqi(i) {
        var t = this.GetText(3),
            e = this.IAm.GetTargetDragonPoolMaxLevelById(this.PoolConfigId),
            e = Math.min(e, i);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "PupuVillage_LevelText", e - 1, e), this.CurrentShowLevel = e,
            this.IAm.CurrentPreviewLevel = this.CurrentShowLevel
    }
    rqi() {
        var i = this.GetButton(0)
            .RootUIComp,
            t = this.GetButton(1)
            .RootUIComp;
        i.SetUIActive(1 !== this.CurrentShowLevel), t.SetUIActive(this.CurrentShowLevel !== this.IAm
            .GetTargetDragonPoolMaxLevelById(this.PoolConfigId))
    }
    K0i() {
        var e = this.IAm.GetTargetDragonPoolLevelById(this.PoolConfigId),
            s = this.IAm.GetTargetDragonPoolMaxLevelById(this.PoolConfigId),
            h = this.GetText(4),
            n = this.IAm.GetTargetDragonPoolActiveById(this.PoolConfigId);
        if (this.CurrentShowLevel === e + 1 || this.CurrentShowLevel === e && this.CurrentShowLevel === s) {
            let i = e;
            this.aPi = 1, 2 === n && (this.aPi = 0), e === s && --i;
            var s = this.IAm.GetTargetDragonPoolLevelNeedCoreById(this.PoolConfigId, i);
            let t = 0;
            var n = (t = 2 === n ? s : this.IAm.GetTargetDragonPoolCoreCountById(this.PoolConfigId)) / s;
            this.GAr.SetFillAmount(n), h.SetText(t + "/" + s)
        } else this.CurrentShowLevel <= e ? (this.aPi = 0, n = this.IAm.GetTargetDragonPoolLevelNeedCoreById(
                this.PoolConfigId, this.CurrentShowLevel - 1), h.SetText(n + "/" + n), this.GAr
            .SetFillAmount(1)) : this.CurrentShowLevel > e + 1 && (this.aPi = 2, s = this.IAm
            .GetTargetDragonPoolLevelNeedCoreById(this.PoolConfigId, this.CurrentShowLevel - 1), h.SetText(
                "0/" + s), this.GAr.SetFillAmount(0))
    }
    jqe() {
        var i = this.IAm.GetTargetDragonPoolLevelRewardById(this.PoolConfigId, this.CurrentShowLevel - 1);
        this.Nbi.RefreshByData(i)
    }
    B5t() {
        var i = this.GetText(6);
        2 === this.IAm.GetTargetDragonPoolActiveById(this.PoolConfigId) && (this.aPi = 3), 1 === this.aPi ? i
            .SetUIActive(!1) : 0 === this.aPi ? (LguiUtil_1.LguiUtil.SetLocalTextNew(i, "MingSuDoneTips"), i
                .SetUIActive(!0)) : 2 === this.aPi ? (LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                "MingSuNotDoneTips"), i.SetUIActive(!0)) : 3 === this.aPi && (LguiUtil_1.LguiUtil
                .SetLocalTextNew(i, "MingSuDoneTips"), i.SetUIActive(!1))
    }
    M3e() {
        var i = this.GetText(8),
            t = 2 === this.IAm.GetTargetDragonPoolActiveById(this.PoolConfigId);
        this.GetItem(9)
            .SetUIActive(!t), this.GetItem(13)
            .SetUIActive(t), t || (t = this.IAm.GetTargetDragonPoolLevelById(this.PoolConfigId), this
                .CurrentShowLevel === t + 1 ? LguiUtil_1.LguiUtil.SetLocalText(i, "MingSuTi_Text3") : LguiUtil_1
                .LguiUtil.SetLocalText(i, "MingSuTi_Text4"))
    }
    Jbi() {
        var i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.CollectItemConfigId);
        this.GetText(10)
            .SetText(i.toString())
    }
}
exports.LaHaiLuoCollectView = LaHaiLuoCollectView;
//# sourceMappingURL=LaHaiLuoCollectView.js.map
