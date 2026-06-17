"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.setPrefabText = exports.predefPrefabSetting = exports.NEW_TAG = void 0;
const UE = require("ue"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConcertoResponseItem_1 = require("../../BattleUi/Views/ConcertoResponseItem"),
    LguiUtil_1 = require("../../Util/LguiUtil");

function setPrefabText(e, r) {
    var t = new StringBuilder_1.StringBuilder;
    const o = [];
    let i = [];
    const n = [];
    let a = 0;
    for (let e = 0; e < r.length;) {
        var s = r.indexOf("[", e);
        if (-1 === s) {
            t.Append(r.substring(e, r.length));
            break
        }
        t.Append(r.substring(e, s));
        var l = r.indexOf("]", s);
        if (!(s < l)) {
            t.Append(r.substring(s + 1, r.length));
            break
        }
        s = r.substring(s + 1, l)
            .split(",");
        if (!(0 < s.length)) return;
        o.push({
            PrefabKey: s[0],
            Args: s
        });
        var u = exports.predefPrefabSetting.get(s[0]);
        if (!u) return;
        var c = u.GetPrefabPathFunc(s);
        n.push(c.length), i = i.concat(c), e = l + 1;
        for (let e = 0; e < c.length; e++) t.Append("<snidx="), t.Append(a), t.Append("/>"), a++
    }
    LguiUtil_1.LguiUtil.LoadAndSetText(e, t.ToString(), i, i => {
        let a = 0;
        o.forEach((e, r, t) => {
            var o = exports.predefPrefabSetting.get(e.PrefabKey);
            o?.Callback && o.Callback(i.slice(a, a + n[r]), e.Args), a += n[r]
        })
    })
}
exports.NEW_TAG = "New:", exports.predefPrefabSetting = new Map([
    ["FightConcertoStateGuide", {
        GetPrefabPathFunc: () => {
            const t = [];
            return ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)
                .forEach((e, r) => {
                    t.push(
                        "/Game/Aki/UI/UIResources/UiFight/Prefabs/FightConcertoState.FightConcertoState")
                }), t
        },
        Callback: (o, e) => {
            ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)
                .forEach((e, r) => {
                    if (r < o.length) {
                        const t = new ConcertoResponseItem_1.ConcertoResponseItem;
                        t.CreateByActorAsync(o[r])
                            .then(() => {
                                t.Refresh(ModelManager_1.ModelManager.BattleUiModel.GetRoleData(
                                        e.Id)), o[r].GetComponentByClass(UE.UIItem
                                    .StaticClass())
                                    .SetUIActive(!0)
                            })
                    }
                })
        }
    }]
]), exports.setPrefabText = setPrefabText;
//# sourceMappingURL=GuidePrefabDefine.js.map
