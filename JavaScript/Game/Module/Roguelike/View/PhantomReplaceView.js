"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomReplaceView = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeDefine_1 = require("../Define/RoguelikeDefine"),
    RoguelikeController_1 = require("../RoguelikeController"),
    PhantomSelectView_1 = require("./PhantomSelectView");
class PhantomReplaceView extends PhantomSelectView_1.PhantomSelectView {
    constructor() {
        super(...arguments), this.ConfirmBtn = () => {
            var e = this.RoguelikeChooseData.RogueGainEntryList[0];
            e ? (ModelManager_1.ModelManager.RoguelikeModel.CurrentRogueGainEntry = e, RoguelikeController_1
                    .RoguelikeController.RogueChooseDataResultRequest(1)) : Log_1.Log.CheckError() && Log_1
                .Log.Error("Roguelike", 8, "当前没有选中的声骸")
        }, this.GiveUpBtn = () => {
            RoguelikeController_1.RoguelikeController.RoguelikeGiveUpGainRequest(this.RoguelikeChooseData
                .Index)
        }, this.RefreshBtnEnableClick = () => {}
    }
    OnStart() {
        super.OnStart(), this.IsShowChooseTips = !0
    }
    RefreshTopPanel() {
        this.TopPanel.RefreshTitle(RoguelikeDefine_1.ROGUELIKEVIEW_1_TEXT);
        var e = this.pho(),
            i = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(e[0].ConfigId),
            e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(e[1].ConfigId);
        this.TopPanel.RefreshSelectTipsText(RoguelikeDefine_1.ROGUELIKEVIEW_2_TEXT, !0, new LguiUtil_1
            .TableTextArgNew(i?.PokemonName), new LguiUtil_1.TableTextArgNew(e?.PokemonName), !0)
    }
    pho() {
        var e = new Array,
            i = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.PhantomEntry;
        return i && e.push(i), 0 < this.RoguelikeChooseData.RogueGainEntryList.length && e.push(this
            .RoguelikeChooseData.RogueGainEntryList[0]), e
    }
}
exports.PhantomReplaceView = PhantomReplaceView;
//# sourceMappingURL=PhantomReplaceView.js.map
