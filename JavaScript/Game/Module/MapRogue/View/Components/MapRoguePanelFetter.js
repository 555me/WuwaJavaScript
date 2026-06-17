"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRoguePanelFetter = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RogueBattleDefine_1 = require("../../../RogueBattle/RogueBattleDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MapRogueFetterStarLvItem_1 = require("./MapRogueFetterStarLvItem"),
    FETTER_DISPLAY_NUM = 5;
class MapRoguePanelFetter extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelSequencePlayer = void 0, this.FetterLayout = void 0, this
            .CheckCanOpenMenu = void 0, this.qo1 = !0, this.oWi = () => {
                var e = new FetterItem;
                return e.OpenMenuFunc = this.IQ1, e
            }, this.Tp1 = () => {
                this.CheckCanOpenMenu && !this.CheckCanOpenMenu() || ControllerHolder_1.ControllerHolder
                    .MapRogueController.OpenRogueFetterView()
            }, this.f0t = e => {
                "Close" === e && (this.GetVerticalLayout(0)
                    .RootUIComp.SetUIActive(this.qo1), this.GetButton(2)
                    .RootUIComp.SetUIActive(this.qo1))
            }, this.cvu = () => {
                this.qo1 = !this.qo1, this.TE1(), this.GetVerticalLayout(0)
                    .RootUIComp.SetUIActive(!0), this.GetButton(2)
                    .RootUIComp.SetUIActive(!0), this.qo1 ? this.LevelSequencePlayer.PlayOrReplaySequenceByName(
                        "Start") : this.LevelSequencePlayer.PlayOrReplaySequenceByName("Close")
            }, this.IQ1 = e => {
                !e.NewRoleBondInfo.v9n || this.CheckCanOpenMenu && !this.CheckCanOpenMenu() ||
                    ControllerHolder_1.ControllerHolder.MapRogueController.OpenRogueFetterView(e.NewRoleBondInfo
                        .v9n)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIExtendToggle],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.Tp1],
            [3, this.cvu]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .LevelSequencePlayer.BindSequenceCloseEvent(this.f0t), this.FetterLayout = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(0), this.oWi), this.TE1()
    }
    OnBeforeShow() {
        this.RefreshFetter()
    }
    RefreshFetter() {
        var e = [];
        for (const i of ModelManager_1.ModelManager.RogueBattleModel.GetAllOwnedRoleBondData()) {
            var t = {
                NewRoleBondInfo: i,
                OldRoleBondInfo: i,
                AddStar: 0
            };
            e.push(t)
        }
        this.FetterLayout.RefreshByData(e.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo)
            .slice(0, FETTER_DISPLAY_NUM))
    }
    TE1() {
        var e = this.qo1 ? "RogueRes_BondMain_Open" : "RogueRes_BondMain_Close";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e)
    }
    SetToggleVisible(e) {
        this.GetExtendToggle(3)
            .RootUIComp.SetUIActive(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && (e = this.FetterLayout?.GetGridByDisplayIndex(0)) ? [e, e] : void 0
    }
}
exports.MapRoguePanelFetter = MapRoguePanelFetter;
class FetterItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.StarLvLayout = void 0, this.OpenMenuFunc = void 0, this
            .oWi = () => {
                return new MapRogueFetterStarLvItem_1.MapRogueFetterStarLvItem
            }, this.Tp1 = () => {
                this.OpenMenuFunc?.(this.Data)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Tp1]
        ]
    }
    OnStart() {
        this.StarLvLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.oWi)
    }
    Refresh(e, t, i) {
        var r = (this.Data = e)
            .NewRoleBondInfo,
            e = this.GetTexture(2),
            s = this.GetText(6),
            o = this.GetText(3),
            a = this.GetSprite(1);
        if (0 === r.v9n) e.SetUIActive(!1), s.SetUIActive(!1);
        else {
            var h = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(r.v9n),
                n = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(r.F6n);
            if (h && n) {
                this.SetTextureShowUntilLoaded(h.Icon, e), e.SetChangeColor(0 === r.F6n, e.changeColor);
                var e = UE.Color.FromHex(n.LvColor),
                    l = (a.SetColor(e), a.SetUIActive(0 < r.F6n), o.SetChangeColor(0 === r.F6n, o.changeColor),
                        LguiUtil_1.LguiUtil.SetLocalTextNew(o, h.Name), s.SetText(r.Whc.toString()), s
                        .SetUIActive(!0), []),
                    n = Array.from(h.StarMap.entries())
                    .sort((e, t) => e[0] - t[0]);
                if (0 < n.length) {
                    var u, _, g = n.at(-1)[0];
                    for ([u, _] of n) {
                        var d = {
                            StageLv: u,
                            StageStarLv: _,
                            CurrentLv: r.F6n,
                            MaxLv: g
                        };
                        l.push(d)
                    }
                    this.StarLvLayout.RefreshByData(l, void 0, !0)
                } else this.StarLvLayout.SetActive(!1)
            }
        }
    }
    SetButtonActive(e) {
        this.GetButton(0)
            .SetSelfInteractive(e)
    }
}
//# sourceMappingURL=MapRoguePanelFetter.js.map
