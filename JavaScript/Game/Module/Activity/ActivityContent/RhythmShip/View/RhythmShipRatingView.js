"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipRatingView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    RhythmShipController_1 = require("../RhythmShipController"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipRatingView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.aiC = void 0, this.mcr = void 0, this.hiC = [], this.liC =
            0, this._iC = new Map, this.wwe = () => {
                this.liC <= 0 || (this.liC--, this.Og())
            }, this.Pwe = () => {
                this.liC >= this.hiC.length - 1 || (this.liC++, this.Og())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UILoopScrollViewComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.wwe],
            [9, this.Pwe]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(i
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.mcr = new RhythmShipRatingItem, await this.mcr.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.aiC = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3),
                this.GetItem(4)
                .GetOwner(), () => new RhythmShipRatingItem), await RhythmShipController_1.RhythmShipController
            .RhythmRankListRequest(), await RhythmShipController_1.RhythmShipController
            .RhythmRankListSelfDataRequest()
    }
    OnStart() {
        var i = this.OpenParam,
            t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(i.LevelId);
        if (t) {
            for (const e of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(i
                    .LevelId) ?? []) this.hiC.push(e.Id);
            this.liC = this.hiC.indexOf(i.SubLevelId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t
                .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.DesName), this.Og()
        }
    }
    Og() {
        var i = this.hiC[this.liC];
        let t = this._iC.get(i);
        t || (t = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelRatingInfo(i), this._iC.set(i, t)), 0 <
            t.length ? (this.aiC?.RefreshByData(t), this.GetLoopScrollViewComponent(3)
                .RootUIComp.SetUIActive(!0), this.GetItem(10)
                .SetUIActive(!1)) : (this.GetLoopScrollViewComponent(3)
                .RootUIComp.SetUIActive(!1), this.GetItem(10)
                .SetUIActive(!0));
        var e = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelSelfRatingInfo(i);
        if (e) {
            var h = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            if (t && 0 < t.length)
                for (const s of t)
                    if (s.PlayerId === h) {
                        e.RankingNumber = s.RankingNumber;
                        break
                    } this.mcr?.RefreshItemByData(e)
        } else this.mcr?.RefreshItemNone();
        i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(i);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), RhythmShipDefine_1.rhythmShipDifficultyText[i
            ?.Difficulty ?? 1]), this.uiC()
    }
    uiC() {
        this.GetButton(9)
            .RootUIComp.SetUIActive(!1), this.GetButton(8)
            .RootUIComp.SetUIActive(!1)
    }
}
exports.RhythmShipRatingView = RhythmShipRatingView;
class RhythmShipRatingItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIArtText],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    Refresh(i, t, e) {
        this.RefreshItemByData(i)
    }
    RefreshItemByData(t) {
        var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(t.RoleId);
        if (e) {
            this.GetArtText(2)
                .SetUIActive(!0), this.GetTexture(6)
                .SetUIActive(!0), this.GetText(5)
                .SetText(t.NameText), this.GetText(7)
                .SetText(t.Accuracy / 100 + "%"), this.GetText(8)
                .SetText(t.Score.toString()), this.SetTextureByPath(e.RoleHeadTexture, this.GetTexture(6));
            e = t.RankingNumber ?? 0;
            this.GetArtText(2)
                .SetText(e.toString());
            let i = "";
            t = this.GetItem(9), e = (0 < e && e <= 3 ? (i = "T_IconRank0" + e, t.SetUIActive(!0), t.SetColor(
                RhythmShipDefine_1.rhythmShipRankNiaLightColor[e])) : (i = "T_IconRank00", t
                .SetUIActive(!1)), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i));
            this.SetTextureByPath(e, this.GetTexture(1)), this.GetItem(10)
                ?.SetUIActive(!1)
        }
    }
    RefreshItemNone() {
        this.GetText(5)
            .SetText(ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerName() ?? ""), this.GetText(7)
            .SetText("-"), this.GetText(8)
            .SetText("-"), this.GetArtText(2)
            .SetUIActive(!1);
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_IconRank00");
        this.SetTextureByPath(i, this.GetTexture(1)), this.GetTexture(6)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            ?.SetUIActive(!0)
    }
}
//# sourceMappingURL=RhythmShipRatingView.js.map
