"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleBuffSelectView = exports.RoleBuffSelectItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeDefine_1 = require("../Define/RoguelikeDefine"),
    RogueSelectResult_1 = require("../Define/RogueSelectResult"),
    RoguelikeController_1 = require("../RoguelikeController"),
    RogueSelectBaseView_1 = require("./RogueSelectBaseView"),
    TopPanel_1 = require("./TopPanel");
class RoleBuffSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RogueGainEntry = void 0, this.vho = void 0, this.OnClickBtnDetailCallback =
            void 0, this.Vao = e => {
                this.vho?.(this.GridIndex, 1 === e)
            }, this.PS1 = () => {
                this.OnClickBtnDetailCallback?.(this.GridIndex)
            }
    }
    Refresh(e, t, i) {
        this.Update(e), this.GetExtendToggle(0)
            .SetToggleState(t ? 1 : 0)
    }
    Update(e) {
        this.RogueGainEntry = e, this.RefreshPanel()
    }
    SetToggleStateChangeCallback(e) {
        this.vho = e
    }
    IsSelect() {
        return 1 === this.GetExtendToggle(0)
            .GetToggleState()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Vao],
            [5, this.PS1]
        ]
    }
    RefreshPanel() {
        var e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterBuffConfig(this.RogueGainEntry
            .ConfigId);
        if (e) {
            0 === ModelManager_1.ModelManager.RoguelikeModel?.GetDescModel() ? this.GetText(1)
                .ShowTextNew(e.AffixDescSimple) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e
                    .AffixDesc, ...e.AffixDescParam), this.GetText(3)
                .ShowTextNew(e.AffixTitle);
            var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RogueCharacterBuff_Type"),
                i = new StringBuilder_1.StringBuilder;
            for (const r of e.AffixTypeList) {
                var s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r);
                i.Append(StringUtils_1.StringUtils.Format(t, s))
            }
            0 < e.AffixTypeList.length ? (this.GetText(6)
                    .ShowTextNew(i.ToString()), this.GetText(6)
                    .SetUIActive(!0)) : this.GetText(6)
                .SetUIActive(!1), this.SetSpriteByPath(e.AffixIcon, this.GetSprite(2), !1), this.GetItem(4)
                .SetUIActive(this.RogueGainEntry.IsNew)
        }
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(1, e)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(0, e)
    }
}
exports.RoleBuffSelectItem = RoleBuffSelectItem;
class RoleBuffSelectView extends RogueSelectBaseView_1.RogueSelectBaseView {
    constructor() {
        super(...arguments), this.ulo = void 0, this.clo = void 0, this.ButtonItem = void 0, this
            .RoleBuffSelectLayout = void 0, this.m8t = () => {
                var e;
                this.ulo.RogueGainEntryList.length <= 0 ? ((e = new Protocol_1.Aki.Protocol.c_s)
                    .RHn = this.ulo?.Index ?? 0, e.AHn = ModelManager_1.ModelManager.RoguelikeModel
                    .CurRoomCount, Net_1.Net.Call(26444, e, () => {
                        UiManager_1.UiManager.CloseView(this.Info.Name, this.ulo?.CallBack)
                    })) : (e = this.GetRoleBuffSelectItem()) ? (ModelManager_1.ModelManager.RoguelikeModel
                    .CurrentRogueGainEntry = e.RogueGainEntry, RoguelikeController_1.RoguelikeController
                    .RogueChooseDataResultRequest(3)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Roguelike", 8, "当前没有选中的角色Buff")
            }, this.Yai = (e, t) => {
                this.RoleBuffSelectLayout.DeselectCurrentGridProxy(), t && this.RoleBuffSelectLayout
                    .SelectGridProxy(e), this.RefreshBtnEnableClick()
            }, this.RefreshBtnEnableClick = () => {
                var e;
                this.ulo.RogueGainEntryList?.length <= 0 ? this.ButtonItem.SetEnableClick(!0) : (e = this
                    .GetRoleBuffSelectItem(), this.ButtonItem.SetEnableClick(void 0 !== e))
            }, this.Tlo = () => {
                var e = new RoleBuffSelectItem;
                return e.SetToggleStateChangeCallback(this.Yai), e.OnClickBtnDetailCallback = this.PS1, e
            }, this.OnDescModelChange = () => {
                for (const e of this.RoleBuffSelectLayout.GetLayoutItemList()) e.RefreshPanel()
            }, this.RoguelikeChooseDataResult = (e, t, i, s) => {
                i && s === this.ulo?.Index && (i = this.GetRoleBuffSelectItem(), (s = new RogueSelectResult_1
                        .RogueSelectResult(e, t, i?.RogueGainEntry))
                    .CallBack = this.ulo.CallBack, UiManager_1.UiManager.CloseAndOpenView(this.Info.Name,
                        "RogueRoleSelectResultView", s))
            }, this.PS1 = e => {
                var t = [];
                for (const i of this.ulo.RogueGainEntryList) t.push(i.ConfigId);
                e = {
                    Index: e,
                    AffixIds: t
                };
                UiManager_1.UiManager.OpenView("RoguelikeRoleAffixDetailView", e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UITexture]
        ]
    }
    GetRoleBuffSelectItem() {
        for (const e of this.RoleBuffSelectLayout.GetLayoutItemList())
            if (e.IsSelect()) return e
    }
    async OnBeforeStartAsync() {
        this.clo = new TopPanel_1.TopPanel, this.AddChild(this.clo), await this.clo.CreateByActorAsync(this
            .GetItem(0)
            .GetOwner());
        var t = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.RoleEntry;
        if (t) {
            t = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(t.ConfigId);
            let e = t.GetRoleConfig()
                .FormationRoleCard;
            var t = t.GetRoleSkinId(); - 1 !== t && (t = ConfigManager_1.ConfigManager.SkinConfig
                .GetRoleSkinConfig(t), e = t.FormationRoleCard), this.SetTextureByPath(e, this.GetTexture(
                1)), this.SetTextureByPath(e, this.GetTexture(5))
        }
    }
    OnStart() {
        ModelManager_1.ModelManager.RoguelikeModel.CurrentRogueGainEntry = void 0, this.ulo = this.OpenParam,
            this.clo.CloseCallback = this.CloseMySelf, this.ButtonItem = new ButtonItem_1.ButtonItem(this
                .GetButton(4)
                .GetRootComponent()), this.ButtonItem.SetFunction(this.m8t), this.RoleBuffSelectLayout =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Tlo), this.PKt()
    }
    OnBeforeDestroy() {
        this.clo.Destroy()
    }
    PKt() {
        this.Llo(), this.Dlo(), this.RefreshBtnText(), this.RefreshBtnEnableClick()
    }
    Llo() {
        this.clo.RefreshTitle(RoguelikeDefine_1.ROGUELIKEVIEW_7_TEXT), this.clo.RefreshSelectTipsText(
            RoguelikeDefine_1.ROGUELIKEVIEW_8_TEXT, !0)
    }
    Dlo() {
        this.RoleBuffSelectLayout.RefreshByData(this.ulo.RogueGainEntryList ?? [])
    }
    RefreshBtnText() {
        this.ButtonItem.SetShowText(RoguelikeDefine_1.ROGUELIKEVIEW_15_TEXT)
    }
}
exports.RoleBuffSelectView = RoleBuffSelectView;
//# sourceMappingURL=RoleBuffSelectView.js.map
