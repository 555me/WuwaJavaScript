"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.VisionMainFetterSuitItem = exports.MainPhantomContent = exports.AttrContent = exports
    .VisionEquipmentRecommendItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    VisionRecommendModel_1 = require("../../PhantomBattle/VisionRecommendModel");
class VisionEquipmentRecommendItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Oo_ = new Array, this.Go_ = new Array, this.Iam = void 0, this.Fo_ =
            new Array, this.No_ = new Array, this.Tam = new Array, this.Vo_ = void 0, this.jo_ = void 0, this
            .bam = void 0, this.O5t = 0, this.ko_ = 0, this.Ho_ = void 0, this.OnDeselectMainPhantomCallback =
            void 0, this.jl_ = () => {
                var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRecommendHelpGroupId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            }, this.Yko = () => {
                this.Oo_ = [], this.Go_ = [], this.ClearSelectMainPhantom()
            }, this.Ram = t => {
                var i;
                this.Iam && t.MonsterId === this.Iam.MonsterId && t.FetterGroupId === this.Iam.FetterGroupId ?
                    this.ClearSelectMainPhantom() : ((i = new VisionRecommendModel_1
                            .VisionMainSelectPhantomData)
                        .MonsterId = t.MonsterId, i.FetterGroupId = t.FetterGroupId, this.Iam = i, this.g_m(this
                            .O5t, this.ko_), this.Wo_())
            }, this.Qo_ = s => {
                if (1 === s.Type) {
                    let i = !1,
                        e = -1;
                    for (let t = 0; t < this.Oo_.length; t++)
                        if (this.Oo_[t].AttrId === s.AttrId && this.Oo_[t].AddType === s.AddType) {
                            i = !0, e = t;
                            break
                        } i ? this.Oo_.splice(e, 1) : ((t = new VisionRecommendModel_1
                            .VisionSelectRecommendData)
                        .AttrId = s.AttrId, t.AddType = s.AddType, this.Oo_.push(t))
                } else {
                    let i = !1,
                        e = -1;
                    for (let t = 0; t < this.Go_.length; t++)
                        if (this.Go_[t].AttrId === s.AttrId && this.Go_[t].AddType === s.AddType) {
                            i = !0, e = t;
                            break
                        } var t;
                    i ? this.Go_.splice(e, 1) : ((t = new VisionRecommendModel_1.VisionSelectRecommendData)
                        .AttrId = s.AttrId, t.AddType = s.AddType, this.Go_.push(t))
                }
                this.Wo_()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.Yko],
            [1, this.jl_]
        ]
    }
    async OnCreateAsync() {
        this.Vo_ = new RecommendAttrItem, await this.Vo_.CreateByActorAsync(this.GetItem(2)
                .GetOwner()), this.Vo_.SetActive(!0), this.jo_ = new RecommendAttrItem, await this.jo_
            .CreateByActorAsync(this.GetItem(3)
                .GetOwner()), this.jo_.SetActive(!0), this.bam = new MainPhantomRecommendItem, await this.bam
            .CreateByActorAsync(this.GetItem(5)
                .GetOwner()), this.bam.SetActive(!0)
    }
    BindOnChangeAttrCallBack(t) {
        this.Ho_ = t
    }
    ChangeCost(t, i) {
        this.ko_ = i, this.bam?.SetUiActive(0 === t), 0 !== t && (this.Iam = void 0), this.g_m(t, i), this
        .Wo_(), this.Pd_(t)
    }
    g_m(t, i) {
        let e = t;
        this.Iam && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(this.Iam
                .MonsterId)[0].Rarity, e = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetPhantomRareConfig(t)
            .Cost), this.O5t = e;
        t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(i, e);
        if (t) {
            var s = t.GetMainAttrRecommendInfo();
            for (let i = this.Oo_.length - 1; 0 <= i; i--) {
                let t = !1;
                for (const n of s)
                    if (n.GetAttrId() === this.Oo_[i].AttrId && n.GetAddType() === this.Oo_[i].AddType) {
                        t = !0;
                        break
                    } t || this.Oo_.splice(i, 1)
            }
            var h = t.GetSubAttrRecommendInfo();
            for (let i = this.Go_.length - 1; 0 <= i; i--) {
                let t = !1;
                for (const r of h)
                    if (r.GetAttrId() === this.Go_[i].AttrId && r.GetAddType() === this.Go_[i].AddType) {
                        t = !0;
                        break
                    } t || this.Go_.splice(i, 1)
            }
        }
    }
    Pd_(t) {
        0 === t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
            "PrefabTextItem_PhantomRecommendTarget_Text", MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("Text_FilterTextAll_Text")) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
            0), "PrefabTextItem_PhantomRecommendTarget_Text", "COST" + t)
    }
    Wo_() {
        var t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleMainPhantomRecommendInfo(this.ko_);
        if (ModelManager_1.ModelManager.VisionRecommendModel.CurrentMainPhantom = this.Iam, t) {
            t = t.GetMainPhantomInfo();
            this.Tam = new Array;
            for (const n of t.slice(0, 3)) {
                var i = new MainPhantomItemData;
                i.MonsterId = n.GetMonsterId(), i.FetterGroupId = n.GetFetterGroupId(), i
                    .CurrentSelectMainPhantom = this.Iam, i.UsageText = n.GetUsageText(), i
                    .OnMainPhantomCallBack = this.Ram, this.Tam.push(i)
            }
            this.bam?.Refresh(this.Tam)
        }
        t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(this.ko_, this.O5t);
        if (ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectMainAttrArray = this.Oo_,
            ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectSubAttrArray = this.Go_, t) {
            var e = t.GetMainAttrRecommendInfo();
            this.Fo_ = new Array;
            for (const r of e) {
                var s = new RecommendItemData;
                s.AttrId = r.GetAttrId(), s.AddType = r.GetAddType(), s.CurrentSelectArray = this.Oo_, s
                    .UsageText = r.GetUsageText(), s.Type = 1, s.OnSelectCallBack = this.Qo_, this.Fo_.push(s)
            }
            this.Vo_?.Refresh(this.Fo_);
            e = t.GetSubAttrRecommendInfo();
            this.No_ = new Array;
            for (const o of e) {
                var h = new RecommendItemData;
                h.AttrId = o.GetAttrId(), h.AddType = o.GetAddType(), h.CurrentSelectArray = this.Go_, h
                    .UsageText = o.GetUsageText(), h.Type = 2, h.OnSelectCallBack = this.Qo_, this.No_.push(h)
            }
            this.jo_?.Refresh(this.No_)
        }
        void 0 !== this.Ho_ && this.Ho_()
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.VisionRecommendModel.CurrentSelectMainAttrArray = [], ModelManager_1
            .ModelManager.VisionRecommendModel.CurrentSelectSubAttrArray = [], ModelManager_1.ModelManager
            .VisionRecommendModel.CurrentMainPhantom = void 0
    }
    ClearSelectMainPhantom(t = !0) {
        let i = !1;
        this.Iam && (this.Iam = void 0, this.O5t = 0, i = !0), this.g_m(this.O5t, this.ko_), i && t ? this
            .OnDeselectMainPhantomCallback?.() : this.Wo_()
    }
}
exports.VisionEquipmentRecommendItem = VisionEquipmentRecommendItem;
class RecommendItemData {
    constructor() {
        this.AttrId = 0, this.AddType = 0, this.CurrentSelectArray = new Array, this.UsageText = "", this.Type = 0,
            this.OnSelectCallBack = void 0
    }
}
class MainPhantomItemData {
    constructor() {
        this.MonsterId = 0, this.FetterGroupId = 0, this.CurrentSelectMainPhantom = void 0, this.UsageText = "",
            this.OnMainPhantomCallBack = void 0
    }
}
class RecommendAttrItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eGe = void 0, this.sGe = () => {
            return new AttrContent
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.sGe)
    }
    Refresh(t) {
        this.eGe?.RefreshByData(t)
    }
}
class MainPhantomRecommendItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eGe = void 0, this.sGe = () => {
            return new MainPhantomContent
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.sGe)
    }
    Refresh(t) {
        this.eGe?.RefreshByData(t)
    }
}
class AttrContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$8i = void 0, this.OnClickTogOption = () => {
            void 0 !== this.$8i && void 0 !== this.$8i.OnSelectCallBack && this.$8i.OnSelectCallBack(this
                .$8i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.OnClickTogOption]
        ]
    }
    Refresh(t, i, e) {
        this.$8i = t;
        var s = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(t.AttrId),
            h = (this.SetTextureByPath(s.Icon, this.GetTexture(1)), 2 === this.$8i.AddType),
            h = h && "" !== s.AnotherName ? s.AnotherName : s.Name,
            s = (this.GetText(2)
                .ShowTextNew(h), t.UsageText);
        this.GetText(3)
            .SetText(s);
        let n = !1;
        for (const r of t.CurrentSelectArray)
            if (r.AttrId === t.AttrId && r.AddType === t.AddType) {
                n = !0;
                break
            } h = n ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(h)
    }
}
exports.AttrContent = AttrContent;
class MainPhantomContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$8i = void 0, this.wam = void 0, this.OnClickTogOption = () => {
            void 0 !== this.$8i && void 0 !== this.$8i.OnMainPhantomCallBack && this.$8i
                .OnMainPhantomCallBack(this.$8i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.OnClickTogOption]
        ]
    }
    async OnBeforeStartAsync() {
        this.wam = new VisionMainFetterSuitItem(this.GetItem(4)), await this.wam.Init()
    }
    OnStart() {
        this.GetItem(5)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!0)
    }
    OnUpdateItem(t) {
        t && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.FetterGroupId)) && this
            .wam.Update(t)
    }
    Refresh(t, i, e) {
        this.$8i = t;
        var s = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(t.MonsterId),
            s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(s.MonsterInfoId),
            s = (s && (this.SetTextureByPath(s.Icon, this.GetTexture(1)), s = s.Name, this.GetText(2)
                .ShowTextNew(s)), ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t
                .FetterGroupId)),
            s = (this.wam?.Refresh(s), t.UsageText);
        this.GetText(3)
            .SetText(s);
        let h = !1;
        s = t.CurrentSelectMainPhantom, s = (h = !(!s || s.MonsterId !== t.MonsterId || s.FetterGroupId !== t
            .FetterGroupId)) ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(s)
    }
}
exports.MainPhantomContent = MainPhantomContent;
class VisionMainFetterSuitItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.wqe = void 0, this.wqe = t
    }
    async Init() {
        await this.CreateByActorAsync(this.wqe.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Update(t) {
        let i = "",
            e = "";
        e = t ? (i = t.FetterElementColor, t.FetterElementPath) : (i = ConfigManager_1.ConfigManager
            .PhantomBattleConfig.GetVisionFetterDefaultColor(), ConfigManager_1.ConfigManager
            .PhantomBattleConfig.GetVisionFetterDefaultTexture());
        t = UE.Color.FromHex(i), this.GetSprite(0)
            .SetColor(t), this.SetTextureByPath(e, this.GetTexture(1)), t = this.GetTexture(1);
        t?.SetWidth(100), t?.SetHeight(100), t?.SetAnchorOffset(new UE.Vector2D(0, 0))
    }
    Refresh(t) {
        t ? this.Update(t) : this.Update(void 0)
    }
}
exports.VisionMainFetterSuitItem = VisionMainFetterSuitItem;
//# sourceMappingURL=VisionEquipmentRecommendItem.js.map
