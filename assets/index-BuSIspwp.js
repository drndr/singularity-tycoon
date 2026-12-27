(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=5e3,t=[],n=1e4,r=`Bedroom Labs`,i=2500,a={"home-server":500,"cloud-gpu":1e3,"cloud-tpu":1500,"tpu-pod":1500},o={days:7,distillPercent:90,fineTunePayoutPercent:125},s=3e4,c={opens:50,stop:{score:90},push:{score:110,time:20},overfit:{score:85}},l={books:35,reviews:45,bilingual:35,"forum-posts":30,"multilingual-corpus":20,"web-text":20,"wiki-news":25},u=[`transformer`,`consumer-gpu`],d=[`books`,`reviews`,`bilingual`],f={adamw:[],"regularized-transformer":[`transformer`,`dropout`],"optimized-transformer":[`transformer`,`adam`],"tuned-transformer":[`transformer`,`dropout`,`adam`],"gpu-cluster":[`home-server`],"length-bucketing":[`subword-tokenization`]},p=`The size of a neural network is often measured by its number of parameters. These are the adjustable numbers, such as weights, that the model learns during training.

A Transformer decoder can be scaled up by adding more layers and increasing the width of each layer. This gives the model more parameters and greater capacity to learn complex patterns in language.`,m=[{id:`transformer`,label:`Transformer`,subtitle:`All-purpose starter design`,category:`research`,role:`architecture`,tier:`Advanced`,painted:!0,info:`Your own working version of the paper. Every word can look directly at every other word in a sentence at once.`,hint:`It can learn from any dataset. A new way of pretraining could turn it into something else.`,match:`Architecture`,summary:`Many earlier language models used recurrent networks to process text one word at a time. Each step had to wait for the previous one, which slowed training. A Transformer network uses self-attention to weigh how much each word matters when interpreting another. A word at the end of a sentence can draw directly on a clue at the beginning. When reading a full sentence, the network can do this for all its words in parallel. Because GPUs can run many calculations at once, this design made it practical to train much larger models.`,gameNote:`This is your own version, built from the printed paper. Its authors trained theirs with Adam and dropout. In the game those are upgrades for your whole lab, and you decide when to look for them. The original is an encoder and a decoder built for translation. Yours handles all three model types.`,reading:[{paper:`transformer`,locator:`§3 · Model architecture`}]},{id:`dropout`,label:`Dropout`,subtitle:`Cuts overfitting when pushing runs`,category:`research`,role:`technique`,tier:`Foundational`,painted:!0,info:`Randomly switches off parts of the network during training so the model generalizes better instead of memorizing.`,hint:`With this, pushing a run further is a much smaller gamble.`,upgrade:{saferBy:25},match:`Technique`,summary:`Large neural networks are capable of learning complex patterns from data. However, they can also learn details that are specific to their training examples, making them less effective on new data. This problem is known as overfitting.

Dropout is a technique that randomly switches off a fraction of the neurons in a neural network during training. A different selection of neurons is switched off for each training example.

Because neurons cannot always rely on the same connections, the network learns to distribute knowledge across multiple pathways and becomes less dependent on individual neurons.

Once training is complete, all neurons are active again. This simple technique can significantly reduce overfitting and improve the model’s performance on data it has never seen before.`,gameNote:`The Transformer’s authors already used dropout. In the game it is a permanent upgrade for your whole lab. It works in every new run, whatever the design, and never takes a slot. How much safer it makes pushing a run is a balance choice.`,reading:[{paper:`dropout`,locator:`§2 · Motivation`},{paper:`early-dropout`,locator:`Abstract`}]},{id:`adam`,label:`Adam Optimizer`,subtitle:`Trains every model faster`,category:`research`,role:`technique`,tier:`Foundational`,painted:!0,info:`Automatically tunes how big each learning step should be, so every training run finishes faster.`,hint:`Shorter runs leave time for more of them.`,upgrade:{timePercent:80},match:`Technique`,summary:`A neural network learns by adjusting millions of numbers called weights. During training, the model makes predictions and measures how far they are from the correct answers. This measure of error is called the loss.

An optimizer decides how to adjust each weight to reduce the loss. If the adjustments are too large, the model can overshoot. If they are too small, learning can take a long time.

Adam keeps track of the direction and magnitude of recent learning signals for each weight. It uses this information to adapt the size of each adjustment individually.

This helps neural networks learn efficiently, even when different parts of the network require very different adjustments.`,gameNote:`The Transformer’s authors already trained with Adam. In the game it is a permanent upgrade for your whole lab, and it works in every new run. Adam’s own paper reports good results against other optimizers, but no fixed speedup. The 20% time saving is a balance choice.`,reading:[{paper:`adam`,locator:`Algorithm 1`}]},{id:`causal-pretraining`,label:`Causal Pretraining`,subtitle:`Learns by guessing the next word`,category:`research`,role:`technique`,tier:`Advanced`,painted:!0,info:`Hides upcoming words so a model learns to write by guessing one word at a time from what came before.`,hint:`Which of your designs could learn to write this way?`,match:`Technique`,summary:`Early language models often relied on datasets prepared for specific tasks. Creating these datasets required considerable human effort, limiting how much information models could learn from.

Causal pretraining allows a model to learn directly from ordinary text by predicting the next word in a sequence. A causal mask prevents the model from accessing future words, while the text itself provides the correct answers.

This approach made it possible to train models on enormous collections of books, articles and websites. A single pretrained model could then be adapted to many different tasks, from answering questions to summarizing documents.`,gameNote:`This is the idea on its own. You still need an architecture that can use it.`,reading:[{paper:`gpt`,locator:`§3.1 · Unsupervised pre-training`},{paper:`transformer`,locator:`§3.2.3 · Decoder self-attention`}]},{id:`gpt-decoder`,label:`GPT-style Decoder`,subtitle:`Specialist for writing text`,category:`research`,role:`architecture`,tier:`Cutting Edge`,painted:!0,info:`A specialist design built to generate text by predicting the next word across large collections of writing.`,hint:`Try a wider text collection, then scale this decoder.`,scorePercent:175,trains:[`Text Generator`],match:`Architecture`,summary:`The original Transformer was designed for translation. It consisted of two components, an encoder that processed the input sentence and a decoder that generated its translation.

GPT (Generative Pre-trained Transformer) adopted a simpler architecture built entirely from Transformer decoder layers. Using causal pretraining, it learned to predict the next word by paying attention to the words that came before it.

To generate text, the model adds each predicted word to its input and repeats the process. This allows it to produce entire sentences and paragraphs, one word at a time.

This architecture became the foundation of modern generative language models, capable of writing stories, generating computer code and holding conversations.`,gameNote:`The paper tested language understanding, such as answering questions. The game skips the second stage and uses this card for generating text.`,reading:[{paper:`gpt`,locator:`§3 · Framework`},{paper:`transformer`,locator:`§3.1 · Decoder`}]},{id:`masked-pretraining`,label:`Masked Pretraining`,subtitle:`Learns by filling in hidden words`,category:`research`,role:`technique`,tier:`Cutting Edge`,painted:!0,info:`Hides random words inside a sentence so a model learns meaning by reading from both directions.`,hint:`Which of your designs could learn to read this way?`,match:`Technique`,summary:`Early language models often relied on datasets prepared for specific tasks. Creating these datasets required considerable human effort, limiting how much information models could learn from.

Masked pretraining allows a model to learn directly from ordinary text by hiding random words and training it to predict them. The model can use information from both sides of each hidden word, while the original text provides the correct answers.

Learning from both directions helped models develop a deeper understanding of how context shapes meaning. This proved particularly effective for tasks such as answering questions, analyzing sentiment and identifying relationships between sentences.`,gameNote:`This is the idea on its own. You still need an architecture that can use it.`,reading:[{paper:`bert`,locator:`§3.1 · Task #1, Masked LM`}]},{id:`bert-encoder`,label:`BERT-style Encoder`,subtitle:`Specialist for judging opinions`,category:`research`,role:`architecture`,tier:`Cutting Edge`,painted:!0,info:`Reads sentences from both directions at once, making it the strongest design for judging opinions and reviews.`,hint:`Find opinions with labels. A client may want the results.`,scorePercent:200,trains:[`Sentiment Classifier`],match:`Architecture`,summary:`The original Transformer was designed for translation. It consisted of two components, an encoder that processed the input sentence and a decoder that generated its translation.

BERT (Bidirectional Encoder Representations from Transformers) adopted a simpler architecture built entirely from Transformer encoder layers. Using masked pretraining, it learned to interpret each word using information from both directions.

As a sentence passes through the encoder layers, the model builds a representation of each word that captures its meaning within the surrounding text.

With a small amount of additional training on labeled examples, BERT could be adapted to a variety of tasks, such as determining whether a movie review was positive or negative, answering questions and identifying relationships between sentences.`,gameNote:`Both stages are folded into one training run, and the card only builds sentiment classifiers. The real model could do much more.`,reading:[{paper:`bert`,locator:`§3.2 · Fine-tuning BERT`}]},{id:`decoder-scaling`,label:`Decoder Scaling`,subtitle:`Makes a Text Generator design bigger`,category:`research`,role:`technique`,tier:`Cutting Edge`,painted:!0,info:`Making a text-writing design much bigger unlocks stronger results when paired with enough data and hardware.`,hint:`Begin with a pretrained decoder rather than the original architecture.`,match:`Technique`,earlySummary:p,summary:p+`

In 2019, researchers at OpenAI trained four versions of the same basic decoder architecture, ranging from 117 million to 1.5 billion parameters. As the models grew larger, they consistently improved at predicting text.

These results helped establish scaling as one of the most important ways to improve language models, provided enough training data and computing power were available.`,gameNote:`Real scaling needs more data and computing power at every step. Here it is one card.`,reading:[{paper:`gpt2`,locator:`§§2.3–3.1 · Tables 2 and 3`},{paper:`scaling`,locator:`Abstract`}]},{id:`gpt2-decoder`,label:`GPT-2-style Decoder`,subtitle:`Large-scale text writer`,category:`research`,role:`architecture`,tier:`Frontier`,painted:!0,info:`A scaled-up text generator that thrives on broad web writing and strong hardware.`,hint:`Use web text and the strongest hardware to reach 800. Upgrades that shorten training help you beat the deadline.`,scorePercent:200,trains:[`Text Generator`],match:`Architecture`,earlySummary:`A larger GPT-style decoder can learn from a wider variety of text. It still trains by predicting the next word, but the patterns it learns can help it perform several tasks.

For example, a question followed by “A:” can lead the model to write an answer. Performing a task without additional training or examples in the prompt is called zero-shot learning.`,summary:`GPT-2 built upon the original GPT architecture by increasing its size and training it on a much larger and more diverse collection of text, gathered from over 8 million web pages.

Like its predecessor, GPT-2 was trained to predict the next word. However, the variety of text it encountered during training allowed it to learn patterns associated with many different language tasks.

By changing the way the input was written, researchers could encourage GPT-2 to translate text, answer questions and summarize articles without additional training for each task. This ability is known as zero-shot learning.

Although its performance was still limited, GPT-2 demonstrated that a single language model could develop a range of capabilities through pretraining alone.`,gameNote:`Your Web Text Archive stands in for the real dataset, called WebText. The game sets the Index for balance.`,reading:[{paper:`gpt2`,locator:`§§3.6–3.8 · Summarization, translation and question answering`},{paper:`scaling`,locator:`Abstract`}]},{id:`text-to-text-pretraining`,label:`Text-to-Text Pretraining`,subtitle:`Turns every task into text in, text out`,category:`research`,role:`technique`,tier:`Cutting Edge`,painted:!0,info:`Treat every language task as text in, text out. Practice by rewriting whole runs of hidden words.`,hint:`Which of your designs both reads and writes?`,match:`Technique`,summary:`Language models were often designed around specific tasks. A translation model produced sentences, a sentiment classifier predicted categories and a question-answering model might select a passage from a document. Each task could require different modifications to the network.

Text-to-text pretraining introduces a unified approach in which both the input and the output are expressed as text.

During pretraining, entire sequences of words are randomly removed from a passage and replaced with special placeholders. The model learns to generate the missing text using the surrounding context.

The same model can then be adapted to different tasks by providing a short instruction alongside the input. Whether translating a sentence, summarizing an article or analyzing sentiment, the model always responds by generating text.`,gameNote:`This is the idea on its own. You still need an architecture that can use it.`,reading:[{paper:`t5`,locator:`§2.4 · Input and output format, §3.1.4 · Unsupervised objective`},{paper:`transformer`,locator:`§3.1 · Encoder and decoder stacks`}]},{id:`t5-encoder-decoder`,label:`T5-style Encoder-Decoder`,subtitle:`Strongest translator · does all tasks`,category:`research`,role:`architecture`,tier:`Frontier`,painted:!0,info:`Handles every task as text in, text out. Your strongest translator, and it can also write and classify text.`,hint:`Train it on many languages with a TPU Pod to reach 800. It can work for every kind of client.`,scorePercent:160,match:`Architecture`,summary:`The original Transformer was designed for translation. It consisted of two components, an encoder that processed the input sentence and a decoder that generated its translation.

While BERT adopted the encoder and GPT adopted the decoder, T5 (Text-to-Text Transfer Transformer) retained both components of the original Transformer architecture.

The encoder processes the entire input, learning how each word relates to the surrounding text. The decoder then generates the output one word at a time. Through a mechanism called cross-attention, the decoder can refer back to the information produced by the encoder at every step.

Combined with text-to-text pretraining, this architecture allowed a single model to perform a wide variety of language tasks, including translation, summarization, question answering and sentiment analysis.`,gameNote:`The game makes this the strongest translator, because your corpus has the many languages that the real model did not practice on. It trains all three model types, but GPT-2 stays better at generating text and BERT at classifying it.`,reading:[{paper:`t5`,locator:`§2 · Setup, §3.7 · Putting it all together`},{paper:`transformer`,locator:`§3.1 · Encoder and decoder stacks`}]},{id:`mixed-precision`,label:`Mixed Precision`,subtitle:`Faster runs with lighter math`,category:`research`,role:`technique`,tier:`Advanced`,painted:!0,info:`Uses lighter 16-bit numbers for most math while protecting delicate values, speeding up every run.`,hint:`The longest runs gain the most.`,upgrade:{timePercent:85},match:`Technique`,summary:`Training a neural network involves billions of calculations. Traditionally, these calculations used 32-bit numbers, which provide a high degree of precision but require more memory and computing power.

Using 16-bit numbers cuts the memory needed to store each number in half and allows modern GPUs to perform calculations much faster. However, the reduced precision can cause small adjustments to the model’s weights to disappear through rounding.

Mixed precision training combines both formats. Most calculations use 16-bit numbers, while a more precise 32-bit copy of the weights preserves even very small adjustments.

This allows larger neural networks to be trained faster and with less memory, often without sacrificing accuracy.`,gameNote:`A permanent upgrade for your whole lab, at work in every new run. The real speedup depends on the hardware and the model. The 15% time saving is a balance choice.`,reading:[{paper:`mixed`,locator:`§3 · Implementation`}]},{id:`subword-tokenization`,label:`Subword Tokenization`,subtitle:`Familiar pieces in unfamiliar words`,category:`research`,role:`technique`,tier:`Advanced`,painted:!0,info:`Splits rare words into familiar pieces so the model can use what it learned from other words.`,hint:`Every new run gains 2% Index, up to the dataset’s ceiling.`,upgrade:{scorePercent:102},match:`Technique`,summary:`Language models process text in small units called tokens. When each token represents a whole word, the model needs an enormous vocabulary to cover even a single language. Rare or unfamiliar words may be reduced to the same unknown token.

Subword tokenization solves this problem by representing words as combinations of smaller, reusable pieces. Common words can remain whole, while less familiar words are split into smaller tokens.

This allows language models to represent a vast range of words with a relatively small vocabulary and share what they learn across words that contain similar pieces.`,gameNote:`The 2% bonus is a game balance choice. In practice, the effect depends on the language and the training data.`,reading:[{paper:`subword`,locator:`Algorithm 1 · Byte pair encoding`}]},{id:`knowledge-distillation`,label:`Knowledge Distillation`,subtitle:`Shrinks a model to run on phones`,category:`research`,role:`technique`,tier:`Foundational`,painted:!0,info:`Train a smaller student model to imitate the predictions of a larger teacher.`,hint:`Distill a strong model onto your bedroom PC, then look for an on-device client.`,match:`Technique`,summary:`Large neural networks can achieve impressive results, but running them often requires considerable computing power and memory. This makes them expensive to operate and difficult to deploy on devices such as smartphones.

Knowledge distillation transfers knowledge from a large, trained network called the teacher to a smaller network called the student. The student learns by trying to reproduce the teacher’s predictions across many examples.

The teacher provides more than just the correct answer. The probabilities it assigns to alternative answers reveal relationships it has learned during training, giving the student additional information to learn from.

This technique allows smaller models to retain much of the performance of larger models while requiring fewer resources, making AI faster, cheaper and more accessible.`,gameNote:`Pair with any original trained generator, classifier or translator at the computing desk. Takes 7 days, keeps the teacher, never raises hardware bills and produces a Distilled student at 90% of the teacher’s Index that runs on a Consumer GPU—qualifying for On-Device App Contracts. A model can be distilled or fine-tuned, not both.`,reading:[{paper:`knowledge-distillation`,locator:`§2 · Distillation`}]},{id:`transfer-learning`,label:`Fine-Tuning`,subtitle:`Clients pay 25% more`,category:`research`,role:`technique`,tier:`Advanced`,painted:!0,info:`Tailor a trained model to real-world tasks so paying clients offer 25% more for it.`,hint:`Fine-tune a model you trained, then deliver the new copy to a client.`,match:`Technique`,summary:`During pretraining, a language model learns general patterns in language from large collections of text. However, specialized domains such as medicine, law and finance often have their own vocabulary, writing styles and conventions.

Fine-tuning continues the training of a pretrained model on a smaller, more focused dataset. By adjusting its existing weights, the model adapts its general knowledge to the specific requirements of a domain or task.

Since much of the underlying knowledge has already been acquired during pretraining, fine-tuning requires significantly less data and computing power than training a model from scratch.

This made it possible to develop specialized AI models even for organizations that lacked the resources to train large language models themselves.`,gameNote:`Fine-tune any original trained model once at the computing desk. It takes 7 days, keeps the original and never raises your bill. The new model has the same Index, and clients pay 25% more for it. Funding stays the same. A model can be distilled or fine-tuned, not both. The real method teaches a model a new task with labeled examples. The game turns that into better pay, and the 25% is a balance choice.`,reading:[{paper:`ulmfit`,locator:`§§3.1–3.3 · Language model pretraining, adaptation and classifier fine-tuning`}]},{id:`consumer-gpu`,label:`Consumer GPU`,subtitle:`Your bedroom PC · no extra bill`,category:`engineering`,role:`hardware`,available:`2017-06-01`,tier:`Foundational`,painted:!0,info:`Your bedroom graphics card. Runs any training job with no extra monthly bill.`,hint:`Use with any architecture and dataset.`},{id:`external-drive`,label:`External Hard Drive`,subtitle:`Room for 2 more models`,category:`engineering`,role:`storage`,available:`2017-09-01`,tier:`Foundational`,painted:!0,price:1500,info:`Extra space for finished models. Your lab can keep four in use instead of two.`,hint:`More models in use means more clients you can deliver to.`,modelSlots:2},{id:`dual-gpu`,label:`Dual GPU Workstation`,subtitle:`Two GPUs at home · no extra bill`,category:`engineering`,role:`hardware`,available:`2017-09-01`,tier:`Advanced`,painted:!0,price:3500,info:`Two graphics cards in one desktop PC. Stronger than your bedroom GPU, with no extra monthly bill.`,hint:`A cheap step up for any recipe you already know.`,scorePercent:135},{id:`home-server`,label:`Home GPU Server`,subtitle:`Strongest at home · 1.75× Index`,category:`engineering`,role:`hardware`,available:`2018-08-01`,tier:`Cutting Edge`,painted:!0,price:1e4,info:`Four graphics cards in a homemade rack. Training on it raises your monthly bill to $3,000. The extra power and cooling stay on every bill after that.`,hint:`With richer data, a translator can pass 500 here.`,scorePercent:175},{id:`cloud-gpu`,label:`Cloud GPU Access`,subtitle:`Rented GPU · 1.5× Index`,category:`engineering`,role:`hardware`,available:`2017-08-01`,tier:`Advanced`,painted:!0,price:3e3,info:`A rented GPU you use over the internet. Training on it raises your monthly bill to $3,500. You pay that only for months you use it.`,hint:`Upgrade a familiar recipe without changing the dataset.`,scorePercent:150,cloud:!0},{id:`cloud-tpu`,label:`Cloud TPU`,subtitle:`Rented AI chip · shorter runs`,category:`engineering`,role:`hardware`,available:`2018-02-01`,tier:`Cutting Edge`,painted:!0,price:4e3,info:`A rented chip built just for AI, so runs also finish sooner. Training on it raises your monthly bill to $4,000. You pay that only for months you use it.`,hint:`A shorter run fits more easily into one calendar month.`,scorePercent:170,timePercent:75,cloud:!0},{id:`tpu-pod`,label:`TPU Pod`,subtitle:`Many rented AI chips · 2× Index`,category:`engineering`,role:`hardware`,available:`2019-03-01`,tier:`Cutting Edge`,painted:!0,price:15e3,info:`Many linked AI chips, rented for your biggest models. Training on it raises your monthly bill to $4,000. You pay that only for months you use it.`,hint:`A specialist design with rich data can reach 800 here.`,scorePercent:200,cloud:!0},{id:`books`,label:`Public Domain Books`,subtitle:`Trains Text Generators`,category:`engineering`,role:`dataset`,available:`2017-06-01`,tier:`Foundational`,painted:!0,price:1e3,info:`A collection of books. Learn which words might come next in a passage.`,hint:`Try a decoder.`},{id:`reviews`,label:`Labeled Movie Reviews`,subtitle:`Trains Sentiment Classifiers`,category:`engineering`,role:`dataset`,available:`2017-06-01`,tier:`Foundational`,painted:!0,price:1e3,info:`Reviews tagged positive or negative. Learn to classify a new opinion.`,hint:`Try an encoder.`},{id:`bilingual`,label:`Bilingual Corpus`,subtitle:`Trains Translation Models`,category:`engineering`,role:`dataset`,available:`2017-06-01`,tier:`Foundational`,painted:!0,price:1e3,info:`Pairs of sentences expressing the same idea in two languages.`,hint:`Keep the encoder and decoder together.`},{id:`multilingual-corpus`,label:`Multilingual Parallel Corpus`,subtitle:`Richer data for Translation Models`,category:`engineering`,role:`dataset`,available:`2018-08-01`,tier:`Advanced`,painted:!0,price:3500,info:`Parliament records, treaties and world news, matched line by line across many languages. The variety makes overfitting less likely.`,hint:`Takes a translator further. An encoder-decoder that handles every task can reach 800 with it.`},{id:`forum-posts`,label:`Online Forum Posts`,subtitle:`Everyday writing for Text Generators`,category:`engineering`,role:`dataset`,available:`2017-11-01`,tier:`Advanced`,painted:!0,price:2e3,info:`Everyday chatter from online forums, full of slang, typos and words no dictionary has.`,hint:`A decoder built for writing learns more here than from books. It still has a ceiling.`},{id:`web-text`,label:`Web Text Archive`,subtitle:`Richer data for Text Generators`,category:`engineering`,role:`dataset`,available:`2018-05-01`,tier:`Advanced`,painted:!0,price:3500,info:`Millions of curated web pages. Gives Text Generators far more variety and room to grow than books alone.`,hint:`A scaled decoder can take advantage of varied text.`},{id:`wiki-news`,label:`Wikipedia & News Corpus`,subtitle:`Richer data for Sentiment Classifiers`,category:`engineering`,role:`dataset`,available:`2019-01-01`,tier:`Advanced`,painted:!0,price:5e3,info:`Encyclopedia articles and news commentary broaden classification beyond short movie reviews with far less overfitting.`,hint:`Pair with a bidirectional encoder on strong hardware to take a classifier to 800.`},{id:`research-grant`,label:`Research Grant`,subtitle:`Quick cash · returns every 3 months`,category:`business`,role:`grant`,available:`2017-06-01`,tier:`Foundational`,painted:!0,info:`A small research award that pays your lab right away with no strings attached.`,hint:`The grant returns after three calendar months.`,grant:{cash:2e3,cooldownMonths:3}},{id:`friends-and-family`,label:`Friends & Family`,subtitle:`One-time backing for any model`,category:`business`,role:`connection`,available:`2017-06-01`,tier:`Foundational`,painted:!0,info:`A family friend is willing to back your bedroom project once you prove the lab can ship a working model.`,hint:`Show any trained model. The connection stays after the round.`},{id:`translation-contract`,label:`Translation Contract`,subtitle:`Buys Translation Models`,category:`business`,role:`contract`,available:`2017-06-01`,tier:`Advanced`,painted:!0,info:`A publisher needs bilingual editions.`,hint:`Match the task. Higher performance increases the fee.`},{id:`localization-contract`,label:`Localization Contract`,subtitle:`High-paying Translation client`,category:`business`,role:`contract`,available:`2018-10-01`,tier:`Advanced`,painted:!0,info:`An international software studio needs its product guides in many languages.`,hint:`Submit a Translation Model with an Index of 350 or more. Pays a higher base fee and improvement bonus than standard contracts.`},{id:`review-contract`,label:`Review Analytics`,subtitle:`Buys Sentiment Classifiers`,category:`business`,role:`contract`,available:`2017-06-01`,tier:`Advanced`,painted:!0,info:`A cinema wants to summarize audience reactions.`,hint:`Match the task. Higher performance increases the fee.`},{id:`copywriting-contract`,label:`Copywriting Contract`,subtitle:`Buys Text Generators`,category:`business`,role:`contract`,available:`2017-06-01`,tier:`Advanced`,painted:!0,info:`A studio wants draft descriptions for its catalog.`,hint:`Match the task. Higher performance increases the fee.`},{id:`archive-contract`,label:`Archive Commission`,subtitle:`Buys Text Generators`,category:`business`,role:`contract`,available:`2019-04-01`,tier:`Advanced`,painted:!0,info:`An archive wants draft continuations of damaged passages.`,hint:`Match the task. Higher performance increases the fee.`},{id:`on-device-contract`,label:`On-Device App Contract`,subtitle:`High-paying client for Distilled models`,category:`business`,role:`contract`,available:`2018-03-01`,tier:`Advanced`,painted:!0,info:`A mobile app studio needs a compact model that runs offline on everyday consumer hardware.`,hint:`Submit any Distilled model. Pays a higher base fee and improvement bonus than standard contracts.`},{id:`local-hardware-contact`,label:`Local Hardware Contact`,subtitle:`20% off all hardware purchases`,category:`business`,role:`partnership`,available:`2017-11-01`,tier:`Advanced`,painted:!0,info:`A local PC and server reseller offers a permanent discount on compute hardware.`,hint:`Buy hardware after making this connection.`,hardwareDiscount:20},{id:`incubator-grant`,label:`Incubator Grant`,subtitle:`One-time award for Index 250+`,category:`business`,role:`funding`,available:`2018-02-01`,tier:`Advanced`,painted:!0,info:`A local startup incubator awards a micro-grant for a model with a Singularity Index of at least 250.`,hint:`Submit one model that meets the threshold.`}],h=[{inputs:[`transformer`,`causal-pretraining`],output:`gpt-decoder`,explanation:`Start from the Transformer, let it see only the words so far and have it predict the next one.`},{inputs:[`transformer`,`masked-pretraining`],output:`bert-encoder`,explanation:`Start from the Transformer and have it recover hidden words from both sides, so it learns context.`},{inputs:[`transformer`,`text-to-text-pretraining`],output:`t5-encoder-decoder`,explanation:`Keep both the encoder and the decoder, and train them to turn text into text. One design then handles translation, generation and classification.`},{inputs:[`gpt-decoder`,`decoder-scaling`],output:`gpt2-decoder`,explanation:`Scale a causal decoder for a larger language modelling task.`}],g={"friends-and-family":{requires:null,cash:5e3,perPoint:0,repeat:`once`},"translation-contract":{requires:`Translation Model`,cash:4e3,perPoint:10,repeat:`consume`},"localization-contract":{requires:`Translation Model`,minScore:350,cash:4500,perPoint:20,repeat:`consume`},"review-contract":{requires:`Sentiment Classifier`,cash:4e3,perPoint:10,repeat:`consume`},"copywriting-contract":{requires:`Text Generator`,cash:4e3,perPoint:10,repeat:`consume`},"archive-contract":{requires:`Text Generator`,cash:4e3,perPoint:10,repeat:`consume`},"on-device-contract":{requires:null,distilled:!0,cash:6e3,perPoint:20,repeat:`consume`},"incubator-grant":{requires:null,minScore:250,cash:9e3,perPoint:0,repeat:`once`}},_={books:{model:`Text Generator`,duration:{unit:`days`,count:14},score:125,ceiling:450},reviews:{model:`Sentiment Classifier`,duration:{unit:`days`,count:21},score:150,ceiling:500},bilingual:{model:`Translation Model`,duration:{unit:`months`,count:1},score:180,ceiling:500},"multilingual-corpus":{model:`Translation Model`,duration:{unit:`days`,count:28},score:250,ceiling:900},"wiki-news":{model:`Sentiment Classifier`,duration:{unit:`days`,count:26},score:200,ceiling:900},"forum-posts":{model:`Text Generator`,duration:{unit:`days`,count:18},score:140,ceiling:500},"web-text":{model:`Text Generator`,duration:{unit:`days`,count:24},score:200,ceiling:900}},v=[{lab:`Googol Labs`,date:`2017-07-01`,score:130},{lab:`OpenMind`,date:`2017-09-01`,score:150},{lab:`Googol Labs`,date:`2017-12-01`,score:250},{lab:`OpenMind`,date:`2018-04-01`,score:350},{lab:`Googol Labs`,date:`2018-06-01`,score:420},{lab:`OpenMind`,date:`2018-09-01`,score:500},{lab:`Googol Labs`,date:`2018-12-01`,score:580},{lab:`OpenMind`,date:`2019-03-01`,score:650},{lab:`Googol Labs`,date:`2019-07-01`,score:720},{lab:`OpenMind`,date:`2019-12-01`,score:800},{lab:`Googol Labs`,date:`2020-01-01`,score:850}],y={from:`2018-01-01`,margin:10,most:100,ceiling:880},b=[{score:150,cash:3e3},{score:350,cash:5e3},{score:500,cash:6e3},{score:650,cash:8e3},{score:800,cash:1e4}],x=[{id:`all-rounder`,label:`All-rounder`,task:`A model of every type at 600 or higher`,models:`every type`,score:600,cash:6e3},{id:`small-but-strong`,label:`Small but strong`,task:`A distilled model at 700 or higher`,models:`distilled`,score:700,cash:6e3}],S={"causal-pretraining":{title:`What comes next?`,question:`Could predicting the next word teach a machine how to write?`,benefit:`Text generation`},"masked-pretraining":{title:`Reading between the lines`,question:`Could reconstructing missing words teach a machine to understand language?`,benefit:`Language understanding`},adam:{title:`Finding the right step`,question:`The paper changes the size of each step. Could that be faster?`,benefit:`Faster training`},dropout:{title:`Learning to forget`,question:`The paper hides parts of its network in training. Could that help yours?`,benefit:`Less overfitting`,needs:{reach:{what:`models`,least:1},hint:`Finish training your first model.`,nudge:`Finish training your first model. It may leave you with new questions.`}},"transfer-learning":{title:`Building on experience`,question:`Could a brief tuning pass adapt a finished model to what clients actually need?`,benefit:`Higher client payouts`,needs:{reach:{what:`datasets`,least:2},track:`Different datasets used`,hint:`Gain experience with two different datasets.`,nudge:`Try working with a second dataset. Seeing more tasks may show how to tailor models for clients.`}},"decoder-scaling":{title:`Thinking bigger`,question:`What happens when we give a text generator more capacity to learn?`,benefit:`Stronger generators`,needs:{cards:[`web-text`],hint:`Train a model on a large archive of web pages.`,nudge:`Books can only teach a writer so much. Train a model on a large archive of web pages and see how far it goes.`}},"mixed-precision":{title:`Doing more with less`,question:`Could using less precise numbers make training more efficient?`,benefit:`Faster computation`,needs:{cards:[`dual-gpu`,`home-server`,`cloud-gpu`,`cloud-tpu`,`tpu-pod`],hint:`Train a model on something stronger than your bedroom PC.`,nudge:`Your bedroom PC has its limits. Training on stronger hardware, at home or rented, could inspire new research.`}},"subword-tokenization":{title:`Breaking down words`,question:`Could a model recognize unfamiliar words by learning smaller, familiar pieces?`,benefit:`Higher Index`,needs:{reach:{what:`datasets`,least:4},track:`Different datasets used`,hint:`Gain experience with four different datasets.`,nudge:`Try training on different datasets. How could a model handle all the new words it encounters?`}},"knowledge-distillation":{title:`Learning from a teacher`,question:`Could a smaller model learn by imitating a larger one?`,benefit:`Smaller models`,needs:{reach:{what:`index`,least:500},track:`Best Index so far`,hint:`Train a model that reaches 500 on the Singularity Index.`,nudge:`How strong can your models get? One that reaches 500 on the Singularity Index would raise new questions.`}},"text-to-text-pretraining":{title:`One model, many jobs`,question:`Could one model learn to translate, summarize and answer questions?`,benefit:`Greater versatility`,needs:{reach:{what:`types`,least:3},track:`Model types trained`,hint:`Train all three types of model.`,nudge:`Could one architecture handle several different kinds of tasks? Try training all three model types.`}}},C={ulmfit:{title:`Universal Language Model Fine-tuning for Text Classification`,authors:`Howard & Ruder`,year:2018,venue:`arXiv 1801.06146`,url:`https://arxiv.org/abs/1801.06146`},"knowledge-distillation":{title:`Distilling the Knowledge in a Neural Network`,authors:`Hinton, Vinyals & Dean`,year:2015,venue:`arXiv 1503.02531`,url:`https://arxiv.org/abs/1503.02531`},transformer:{title:`Attention Is All You Need`,authors:`Vaswani et al.`,year:2017,venue:`arXiv 1706.03762`,url:`https://arxiv.org/abs/1706.03762`},dropout:{title:`Dropout: A Simple Way to Prevent Neural Networks from Overfitting`,authors:`Srivastava et al.`,year:2014,venue:`JMLR`,url:`https://jmlr.org/papers/v15/srivastava14a.html`},adam:{title:`Adam: A Method for Stochastic Optimization`,authors:`Kingma & Ba`,year:2014,venue:`arXiv 1412.6980`,url:`https://arxiv.org/abs/1412.6980`},gpt:{title:`Improving Language Understanding by Generative Pre-Training`,authors:`Radford et al.`,year:2018,venue:`OpenAI report`,url:`https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf`},bert:{title:`BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding`,authors:`Devlin et al.`,year:2018,venue:`arXiv 1810.04805`,url:`https://arxiv.org/abs/1810.04805`},gpt2:{title:`Language Models are Unsupervised Multitask Learners`,authors:`Radford et al.`,year:2019,venue:`OpenAI report`,url:`https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf`},t5:{title:`Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer`,authors:`Raffel et al.`,year:2019,venue:`arXiv 1910.10683`,url:`https://arxiv.org/abs/1910.10683`},"scaling-laws":{title:`Scaling Laws for Neural Language Models`,authors:`Kaplan et al.`,year:2020,venue:`arXiv 2001.08361`,url:`https://arxiv.org/abs/2001.08361`},subword:{title:`Neural Machine Translation of Rare Words with Subword Units`,authors:`Sennrich, Haddow & Birch`,year:2016,venue:`ACL 2016`,url:`https://aclanthology.org/P16-1162/`},mixed:{title:`Mixed Precision Training`,authors:`Micikevicius et al.`,year:2017,venue:`arXiv 1710.03740`,url:`https://arxiv.org/abs/1710.03740`},"early-dropout":{title:`Improving neural networks by preventing co-adaptation of feature detectors`,authors:`Hinton et al.`,year:2012,venue:`arXiv 1207.0580`,url:`https://arxiv.org/abs/1207.0580`},scaling:{title:`Deep Learning Scaling is Predictable, Empirically`,authors:`Hestness et al.`,year:2017,venue:`arXiv 1712.00409`,url:`https://arxiv.org/abs/1712.00409`,published:`2017-12-01`}},w=[{id:`paper-transformer`,paper:`transformer`,cardId:`transformer`,published:`2017-06-12`,opening:!0,institution:`Google Brain and Google Research`,summary:`Attention connects tokens directly across a sequence. You start with a working version of it.`,context:`It was written for translation. Earlier translators read a sentence word by word, and this one takes in all of it at once.`},{id:`paper-mixed`,paper:`mixed`,cardId:`mixed-precision`,published:`2017-10-10`,institution:`NVIDIA and Baidu Research`,summary:`Lower precision can reduce memory use during training while selected values retain higher precision.`,context:`The authors trained large networks this way and kept the same accuracy.`},{id:`paper-ulmfit`,paper:`ulmfit`,cardId:`transfer-learning`,published:`2018-01-18`,institution:`fast.ai, University of San Francisco, Insight Centre at NUI Galway and Aylien`,summary:`A language model trained on general text can learn to classify movie reviews with fewer labeled examples.`,context:`With only 100 labeled examples, it matched a model trained from scratch on 100 times as many.`},{id:`paper-gpt`,paper:`gpt`,cardId:`gpt-decoder`,published:`2018-06-11`,institution:`OpenAI`,summary:`Researchers have found that a Transformer trained to predict the next word can learn surprisingly powerful language representations.`,context:`Most language models are built for one task and need many labeled examples. This one first read thousands of books, then needed only a little extra training for each new task.`},{id:`paper-bert`,paper:`bert`,cardId:`bert-encoder`,published:`2018-10-11`,institution:`Google AI Language`,summary:`What if a model could understand a sentence by reconstructing words hidden somewhere in the middle?`,context:`It reads in both directions at once, and it set new records on eleven language tasks.`},{id:`paper-gpt2`,paper:`gpt2`,cardId:`gpt2-decoder`,published:`2019-02-14`,institution:`OpenAI`,summary:`A familiar text generator appears to become substantially more capable when researchers increase its size.`,context:`OpenAI released only a smaller version at first, because it worried about misuse.`},{id:`paper-t5`,paper:`t5`,cardId:`t5-encoder-decoder`,published:`2019-10-23`,institution:`Google`,summary:`Researchers have found a way to express many different language tasks through a single text-to-text framework.`,context:`Its authors compared many ways to train a model, then put the best ones together. Their largest had 11 billion parameters.`},{id:`paper-scaling-laws`,paper:`scaling-laws`,cardId:null,published:`2020-01-23`,institution:`OpenAI`,summary:`Language models improve along smooth, predictable curves as the model, its data and its computing power grow. The next steps may need more than a bedroom.`,context:`The authors trained models of many sizes and saw the same pattern each time.`}],T=864e5,E=Date.parse(`2017-06-01`),D=e=>new Date(E+e*T),O=e=>(Date.parse(e)-E)/T,k=O(`2020-02-01`),A=(e,t)=>new Date(Date.UTC(e,t+1,0)).getUTCDate();function j(e,t){let n=D(e),r=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+t,1)),i=A(r.getUTCFullYear(),r.getUTCMonth());return r.setUTCDate(Math.min(n.getUTCDate(),i)),(r.getTime()-E)/T}var M=e=>D(e).toLocaleDateString(`en-US`,{timeZone:`UTC`,month:`short`,day:`numeric`});function N(e){let t=D(e);return(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,1)-E)/T}function P(e){let t=D(e);return s/A(t.getUTCFullYear(),t.getUTCMonth())}var ee=new Map(m.map(e=>[e.id,e]));function F(e){let t=ee.get(e);if(!t)throw Error(`Unknown card: ${e}`);return t}var I=e=>e.phase===`bankrupt`||e.phase===`finished`,te=e=>e.job!==null&&e.day<e.job.setupEnds,L=e=>e.job!==null&&e.day>=e.job.setupEnds;function R(e){return Object.values(e.results).reduce((e,t)=>e&&e.score>=t.score?e:t,null)}var ne=(e,t)=>Object.entries(e.results).every(([n,r])=>n===t||r.score<e.results[t].score),z=e=>Object.keys(e.results).filter(t=>!e.archived.includes(t)),re=e=>e.owned.reduce((e,t)=>e+(F(t).modelSlots??0),2),B=e=>e.crowded&&!I(e)?Math.max(0,z(e).length-re(e)):0,ie=e=>v.filter(t=>O(t.date)<=e.day).map(t=>{let n=e.answers[t.date];return n===void 0?t:{...t,score:n}}),ae=e=>v.find(t=>O(t.date)>e.day);function oe(e,t){let n=ae(e);return n?{lab:n.lab,days:O(n.date)-t}:null}function se(e){let t=new Map,n=R(e);n&&t.set(`You`,n.score);for(let{lab:n,score:r}of ie(e))t.set(n,Math.max(r,t.get(n)??0));return[...t].map(([e,t])=>({lab:e,score:t})).sort((e,t)=>t.score-e.score)}var ce=`model:`,le=e=>ce+e,V=e=>e.startsWith(ce),ue=e=>e.slice(6),de=e=>e.includes(`distill:`),fe=e=>e.includes(`finetune:`),H=e=>[fe(e)&&`Fine-tuned`,de(e)&&`Distilled`].filter(Boolean).join(` `);function pe(e){return e.replaceAll(`distill:`,`knowledge-distillation+`).replaceAll(`finetune:`,`transfer-learning+`).split(/[:+]/).flatMap(e=>f[e]??e)}var me=(e,{available:t})=>t===void 0||O(t)<=e.day,he=(e,t)=>Math.max(O(t.available),e.cooldowns[t.id]??0);function ge(e){let t=Object.entries(e.results).filter(([e])=>!H(e)),n=new Set(t.flatMap(([e])=>pe(e)));return{cards:n,models:t.length,datasets:[...n].filter(e=>e in _).length,types:new Set(t.map(([,e])=>e.model)).size,index:Math.max(0,...t.map(([,e])=>e.score))}}var _e=(e,{cards:t,reach:n})=>t?t.some(t=>e.cards.has(t)):e[n.what]>=n.least;function U(e){let t=ge(e),n=e.task?.kind===`investigate`?e.task.cardId:null,r=t=>S[t].needs?+!!e.noticed.includes(t):2;return Object.entries(S).filter(([r,{needs:i}])=>!e.owned.includes(r)&&(!i||r===n||_e(t,i))).map(([e])=>e).sort((e,t)=>r(e)-r(t))}var et=e=>U(e).filter(t=>!e.noticed.includes(t)),tt=e=>m.filter(t=>t.category===`business`&&!e.owned.includes(t.id)&&!(t.id in e.contractBest)),nt=e=>tt(e).filter(t=>he(e,t)<=e.day).sort((e,t)=>e.id<t.id?-1:1),rt=e=>m.filter(t=>t.price!==void 0&&!e.owned.includes(t.id)&&me(e,t)),it=e=>rt(e).filter(e=>!0),at=e=>e.phase===`running`?it(e).filter(t=>!e.noticed.includes(t.id)).sort((e,t)=>O(t.available)-O(e.available)).map(e=>e.id):[];function ot(e,t){if(t.role!==`hardware`&&t.role!==`storage`)return t.price;let n=e.owned.map(e=>F(e).hardwareDiscount??0);return cn(t.price,100-Math.max(0,...n))}function st(e,t){if(I(e))return pt;if(e.phase===`opening`)return`You can buy this once your first training run has started.`;let n=it(e).find(e=>e.id===t);if(!n)return`That card is not for sale.`;let r=ot(e,n)-e.cash;return r>0?`You are $${r.toLocaleString(`en-US`)} short.`:null}function ct(e,t){let n=w.find(e=>e.paper===t),r=n?.published??C[t].published;return!!n?.opening||r===void 0||O(r)<=e.day}var lt=e=>w.filter(t=>ct(e,t.paper)),ut=e=>I(e)?void 0:lt(e).find(t=>!t.opening&&!e.dismissed.includes(t.id));function dt(e,t){let n=t.cardId===null?void 0:e.acquired[t.cardId];return!t.opening&&n!==void 0&&n<O(t.published)?n:null}var ft=(e,t)=>e.owned.map(F).filter(e=>e.reading?.some(e=>e.paper===t)),pt=`This run is over.`;function mt(e){return I(e)?pt:L(e)?`The PC is training until ${M(e.job.finishes)}.`:B(e)?`Choose which model to archive first.`:gt(e)}function ht(e){return I(e)?pt:e.phase===`opening`?`Start your first training run at the computing desk.`:gt(e)}function gt(e){return te(e)?`You are setting up the PC until ${M(e.job.setupEnds)}.`:e.task?`You are ${{investigate:`following an idea`,combine:`designing an architecture`,discover:`making calls`,followup:`calling a client`}[e.task.kind]} until ${M(e.task.finishes)}.`:null}var _t=e=>e.day+7>k?`A new design takes 7 days and would finish after the final review on ${M(k)}.`:null;function en(e,t){return t.kind===`train`||t.kind===`adapt`?mt(e):t.kind===`combine`?ht(e)??_t(e):I(e)?pt:null}function tn(e){let t=ht(e);if(t)return t;if(nt(e).length>0)return null;let n=Math.min(...tt(e).map(t=>he(e,t)));return n<k?`No new business until ${M(n)}.`:`No new business before the final review.`}function nn(e,t){return I(e)?pt:t in e.contractBest?e.owned.includes(t)?`This client is already waiting for a model.`:pr(e,t)?e.day+7<k?null:`A call takes 7 days, and the final review comes first.`:`This client now asks for a Singularity Index of ${cr(e,t)} or higher.`:`Only a client who has bought from you can be called back.`}var rn=(e,t)=>nn(e,t)??ht(e),an=(e,t)=>Math.max(0,...Object.entries(a).filter(([n])=>e.includes(n)&&!!F(n).cloud===t).map(([,e])=>e)),on=({job:e})=>e?.kind===`train`?an(pe(e.key),!0):0;function sn(e,t=[]){let n=[...Object.keys(e.results),...e.job?[e.job.key]:[]].filter(e=>!H(e)).flatMap(pe);return i+Math.max(an([...n,...t],!1),e.monthCloudBill,an(t,!0))}function cn(e,...t){let n=100**t.length;return Math.floor((2*t.reduce((e,t)=>e*t,e)+n)/(2*n))}var ln=(e,{ceiling:t})=>Math.min(e,t),un=e=>e.split(/[+:]/).find(e=>e in _),dn=(e,t)=>Math.max(0,...z(e).map(n=>un(n)===t?e.results[n].score:0));function fn(e,{unit:t,count:n},r){let i=t===`months`?j(e,n)-e:n;return e+Math.ceil(r.reduce((e,t)=>e*t,i)/100**r.length)}var pn=e=>e.owned.map(F).filter(e=>e.upgrade);function mn(e,t,n){let r=t.flatMap(e=>e.scorePercent??[]),i=n.flatMap(e=>e.upgrade?.scorePercent??[]);return ln(cn(e.score,...r,...i),e)}function hn(e,t,n){let r=pn(e),i=r.map(e=>e.upgrade);return{times:i.flatMap(e=>e.timePercent??[]),score:mn(_[t],n,r),risk:Math.max(5,i.reduce((e,t)=>e-(t.saferBy??0),l[t]))}}var gn=e=>Object.keys(e.results).length>0,_n=({setupEnds:e,finishes:t,choice:n})=>e+Math.ceil(((n?.planned??t)-e)*c.opens/100);function er(e){let{job:t}=e;if(!t||t.kind===`adapt`||t.choice||e.phase!==`running`||!gn(e)||e.day<_n(t)||e.day+1>=t.finishes)return null;let{score:n}=t,r={ceiling:Math.max(n,_[un(t.key)].ceiling)},i=({score:e},t)=>({score:ln(cn(n,e),r),finishes:t}),a=t.finishes+Math.ceil((t.finishes-t.setupEnds)*c.push.time/100),o=i(c.push,a);return{stop:i(c.stop,e.day+1),finish:{score:n,finishes:t.finishes},push:{...o,risk:t.risk,overfit:i(c.overfit,a),blocked:o.score<=n?`Dataset ceiling reached.`:a>k?`Would finish after the final review.`:null}}}var tr=(e,t)=>!_t(e)&&h.some(n=>n.inputs.includes(t)&&n.inputs.every(t=>e.owned.includes(t))&&!e.owned.includes(n.output)),nr=`These cards do not work together.`,rr=`You already trained these cards.`,ir=(e,t,n)=>`You already made ${n}.${gr(e,pe(t)).ok?` Train this model to a higher Index first.`:``}`;function ar(e,t,n,r){let i=`${n}:${t}`,{model:a}=e.results[t];return(e.results[i]?.score??-1)>=r&&!e.archived.includes(i)?{ok:!1,reason:ir(e,t,`a ${H(i).toLowerCase()} copy`)}:{ok:!0,project:{kind:`adapt`,key:i,model:a,score:r,setupEnds:e.day,finishes:e.day+o.days,run:0}}}function or(e,t,{model:n,score:r}){let{distilled:i,requires:a,minScore:o=0}=g[e];return i&&!de(t)?`variant`:a&&a!==n?`type`:r<o?`score`:null}var sr=(e,t)=>Math.max(0,...z(e).map(n=>or(t,n,e.results[n])?0:e.results[n].score));function cr(e,t){let n=e.contractBest[t];return n===void 0?g[t].minScore??0:Math.max(n,e.contractBenchmark[t]??0)+1}function lr(e,t,n){let r=g[t],i=e.results[n],a=or(t,n,i);if(a===`variant`)return{ok:!1,reason:`This client needs a Distilled model.`};if(a===`type`)return{ok:!1,reason:nr};if(e.claimed.includes(t))return{ok:!1,reason:`This deal has already been paid.`};if(a===`score`)return{ok:!1,reason:`This deal needs a model with a Singularity Index of ${r.minScore} or higher.`};let s=cr(e,t);if(i.score<s)return{ok:!1,reason:`This client now asks for a Singularity Index of ${s} or higher. Train a better model to earn another payment.`};let c=i.score-(e.contractBest[t]??0),l=r.cash+r.perPoint*c;return{ok:!0,project:{kind:`deal`,cardId:t,payout:r.repeat===`consume`&&fe(n)?10*cn(l,o.fineTunePayoutPercent,10):l,score:i.score}}}function ur(e){let{requires:t,distilled:n}=g[e],r=m.filter(e=>e.upgrade),i=m.filter(e=>e.role===`architecture`),a=m.filter(e=>e.role===`hardware`),s=0;for(let e of Object.values(_))if(!(t&&e.model!==t)){for(let t of i)if(!t.trains||t.trains.includes(e.model))for(let n of a){let i=ln(cn(mn(e,[t,n],r),c.push.score),e);i>s&&(s=i)}}return n?cn(s,o.distillPercent):s}var dr=(e,t)=>z(e).flatMap(n=>{let r=lr(e,t,n);return r.ok&&r.project.kind===`deal`?[{key:n,score:r.project.score,payout:r.project.payout}]:[]}).sort((e,t)=>t.score-e.score||t.payout-e.payout),fr=(e,t)=>!!g[t]&&!e.claimed.includes(t)&&z(e).some(n=>lr(e,t,n).ok),pr=(e,t)=>g[t]?.repeat===`consume`&&fr(e,t),mr=e=>Object.keys(e.results).length>0&&Object.keys(e.contractBest).length===0,hr=e=>mr(e)&&!e.owned.some(t=>pr(e,t))?nt(e).filter(t=>pr(e,t.id)):[];function gr(e,t){let n=[...new Set(t)].sort(),r={ok:!1,reason:nr};if(n.length!==t.length)return r;let i=n.filter(e=>!e.startsWith(ce));if(!i.every(t=>e.owned.includes(t)))return r;if(i.length<n.length){if(n.length!==i.length+1)return r;let t=ue(n.find(V)),a=e.results[t];if(!a||!Object.hasOwn(e.results,t))return r;if(e.archived.includes(t))return{ok:!1,reason:`This model is archived.`};if(i.length===1&&i[0]===`knowledge-distillation`)return de(t)?{ok:!1,reason:`This model is already distilled.`}:fe(t)?{ok:!1,reason:`A fine-tuned model cannot be distilled.`}:ar(e,t,`distill`,cn(a.score,o.distillPercent));if(i.length===1&&i[0]===`transfer-learning`)return fe(t)?{ok:!1,reason:`This model is already fine-tuned.`}:de(t)?{ok:!1,reason:`A distilled model cannot be fine-tuned.`}:ar(e,t,`finetune`,a.score);let s=i[0];return s&&g[s]&&n.length===2?lr(e,s,t):r}let a=i.length===2&&h.find(e=>e.inputs.every(e=>i.includes(e)));if(a)return e.owned.includes(a.output)?{ok:!1,reason:`You already have ${F(a.output).label}.`}:{ok:!0,project:{kind:`combine`,output:a.output,finishes:e.day+7}};let s=i.map(F);if(s.map(e=>e.role).sort().join()!==`architecture,dataset,hardware`)return r;let c=s.find(e=>e.role===`dataset`).id,l=_[c];if(s.some(e=>e.trains&&!e.trains.includes(l.model)))return r;let u=i.join(`+`),d=e.results[u],f=e.day+3,{times:p,score:m,risk:v}=hn(e,c,s);return d&&d.score>=m&&!e.archived.includes(u)?{ok:!1,reason:rr}:{ok:!0,project:{kind:`train`,key:u,model:l.model,run:(d?.runs??0)+1,setupEnds:f,finishes:fn(f,l.duration,[...p,...s.map(e=>e.timePercent??100)]),score:m,risk:v}}}function _r(e,t,r=``){if(!d.includes(e))throw Error(`Not a starter dataset: ${e}`);return{lab:r.trim().slice(0,24).trim()||`Bedroom Labs`,phase:`opening`,day:0,dayMs:0,speed:1,paused:!1,cash:n,earned:0,monthCloudBill:0,seed:t,owned:[...u,e],acquired:Object.fromEntries([...u,e].map(e=>[e,0])),dismissed:[],noticed:[],learned:[],claimed:[],contractBest:{},contractBenchmark:{},cooldowns:{},task:null,job:null,results:{},archived:[],crowded:!1,naming:null,prizeWins:[],answers:{},goals:{},stock:[],shown:[],indexSeen:0}}function ei(e,t){e.owned.push(t),e.acquired[t]??=e.day,B(e)||(e.crowded=!1)}function ti(e,t){e.cash+=t,e.earned+=t}function ni(e,t){switch(t.type){case`confirm`:{let n=gr(e,t.ids);if(!n.ok)return n;let{project:r}=n,i=en(e,r);if(i)return{ok:!1,reason:i};r.kind===`train`||r.kind===`adapt`?(e.job={...r,started:e.day},e.monthCloudBill=Math.max(e.monthCloudBill,on(e)),e.phase=`running`):r.kind===`combine`?e.task={...r,inputs:[...t.ids],started:e.day}:(ti(e,r.payout),g[r.cardId].repeat===`once`?e.claimed.push(r.cardId):(e.contractBest[r.cardId]=r.score,e.contractBenchmark[r.cardId]=sr(e,r.cardId),e.owned=e.owned.filter(e=>e!==r.cardId)));break}case`buy`:{let n=st(e,t.cardId);if(n)return{ok:!1,reason:n};e.cash-=ot(e,F(t.cardId)),ei(e,t.cardId);break}case`investigate`:{let{cardId:n}=t,r=ht(e);if(r)return{ok:!1,reason:r};if(!U(e).includes(n))return{ok:!1,reason:`That is not on the desk.`};e.task={kind:`investigate`,cardId:n,started:e.day,finishes:e.day+7};break}case`notice`:e.noticed.push(...[...et(e),...at(e)].filter(e=>t.ids.includes(e)));break;case`viewIndex`:e.indexSeen=R(e)?.score??0;break;case`call`:{let t=tn(e);if(t)return{ok:!1,reason:t};e.task={kind:`discover`,category:`business`,started:e.day,finishes:e.day+7};break}case`followup`:{let{cardId:n}=t,r=rn(e,n);if(r)return{ok:!1,reason:r};e.task={kind:`followup`,cardId:n,started:e.day,finishes:e.day+7};break}case`steer`:{let n=er(e);if(!n)return{ok:!1,reason:`There is nothing to decide right now.`};let{finish:r,push:i}=n;if(t.choice===`push`&&i.blocked)return{ok:!1,reason:i.blocked};let a=t.choice===`push`&&di(e)*100<i.risk,{score:o,finishes:s}=a?i.overfit:n[t.choice];Object.assign(e.job,{score:o,finishes:s,choice:{kind:t.choice,planned:r.finishes,...a&&{overfit:a}}});break}case`nameModel`:{let n=e.naming&&e.results[e.naming];if(!n)return{ok:!1,reason:`There is no model to name.`};n.name=t.name.trim().slice(0,40)||n.name,e.naming=null;break}case`archive`:{let n=B(e),r=z(e);if(!n)return{ok:!1,reason:`Every model has a slot.`};if(t.keys.length!==n||new Set(t.keys).size!==n||!t.keys.every(e=>r.includes(e)))return{ok:!1,reason:`Choose ${n} model${n===1?``:`s`} to archive.`};e.archived.push(...t.keys),e.crowded=!1;break}case`dismissPaper`:if(ut(e)?.id!==t.eventId)return{ok:!1,reason:`There is no such notice.`};e.dismissed.push(t.eventId);break;case`setSpeed`:e.speed=t.speed;break;case`togglePause`:if(e.phase!==`running`)return{ok:!1,reason:I(e)?pt:`The clock has not started yet.`};e.paused=!e.paused}return{ok:!0}}function ri(e,t,n){let r=[];for(let i of b.slice(e.prizeWins.length)){if(i.score>n)break;e.prizeWins.push({winner:t,day:e.day}),r.push({type:`prizeWon`,winner:t,score:i.score,cash:i.cash}),t===`You`&&ti(e,i.cash)}return r}var ii=[...new Set(Object.values(_).map(e=>e.model))];function ai(e,{models:t,score:n}){let r=t=>Math.max(0,...Object.entries(e.results).filter(([e,n])=>t(e,n.model)).map(([,e])=>e.score));return t===`distilled`?[r(de),n]:[ii.filter(e=>r((t,n)=>n===e)>=n).length,ii.length]}var oi=(e,t)=>Object.values(e.results).reduce((e,n)=>n.model===t?e+n.runs:e,0);function si(e){let t=[];if(e.phase!==`running`)return t;if(e.day+=1,e.job?.setupEnds===e.day&&t.push({type:`trainingStarted`}),e.job&&_n(e.job)===e.day&&er(e)&&t.push({type:`plateau`}),e.job&&e.job.finishes<=e.day){let{key:n,model:r,run:i,score:a,choice:o,kind:s}=e.job,c=e.results[n],l=e.archived.includes(n);if(e.job=null,!c||a>c.score){let t=s===`adapt`?`${H(n)} ${r}`:`${r} v${oi(e,r)+1}`;e.results[n]={model:r,name:t,score:a,runs:i},e.naming=n}else c.runs=i;e.archived=e.archived.filter(e=>e!==n),e.crowded=z(e).length>re(e)&&(!c||l),s===`adapt`?t.push({type:`adapted`,model:`${H(n)} ${r}`,score:a}):t.push({type:`trained`,model:r,score:a,...o?.overfit&&{overfit:!0},...l&&c.score>=a&&{restored:!0}})}if(e.task&&e.task.finishes<=e.day){let n=e.task;if(e.task=null,n.kind===`combine`)e.owned.includes(n.output)||ei(e,n.output),e.learned.includes(n.output)||e.learned.push(n.output),t.push({type:`combined`,cardId:n.output});else if(n.kind===`followup`)e.owned.includes(n.cardId)||ei(e,n.cardId),t.push({type:`clientReady`,cardId:n.cardId});else if(n.kind!==`discover`)e.owned.includes(n.cardId)||ei(e,n.cardId),t.push({type:`investigated`,cardId:n.cardId});else{let n=hr(e),r=n.length>0?n:nt(e),i=r.length>0?r[Math.floor(di(e)*r.length)]:null;i?.grant?(ti(e,i.grant.cash),e.cooldowns[i.id]=j(e.day,i.grant.cooldownMonths)):i&&ei(e,i.id),t.push({type:`discovered`,cardId:i?.id??null})}}t.push(...ri(e,`You`,R(e)?.score??0),...function(e){return x.filter(t=>{let[n,r]=ai(e,t);return!(t.id in e.goals)&&n>=r}).map(({id:t,cash:n})=>(e.goals[t]=e.day,ti(e,n),{type:`goalMet`,goalId:t,cash:n}))}(e));for(let n of v){if(O(n.date)!==e.day)continue;let{score:r,answering:i}=ci(e,n);r!==n.score&&(e.answers[n.date]=r),t.push(i===void 0?{type:`released`,lab:n.lab,score:r}:{type:`released`,lab:n.lab,score:r,answering:i},...ri(e,n.lab,r))}if(D(e.day).getUTCDate()===1){let n=sn(e);e.cash-=n,e.cash>=0&&(e.monthCloudBill=on(e)),t.push({type:`billed`,amount:n})}return e.cash<0?e.phase=`bankrupt`:e.day>=k&&(e.phase=`finished`),I(e)?(e.naming=null,t.push({type:`ended`})):rt(e).some(t=>O(t.available)===e.day)&&t.push({type:`restocked`}),t}function ci(e,{date:t,score:n}){let r=R(e)?.score;if(r===void 0||O(t)<O(y.from)||r<Math.max(0,...v.filter(t=>O(t.date)<e.day).map(t=>e.answers[t.date]??t.score)))return{score:n};let i=b[e.prizeWins.length]?.score,a=[r+y.margin,n+y.most,y.ceiling];i!==void 0&&n<i&&a.push(i-y.margin);let o=Math.max(n,Math.min(...a));return o>n&&o>r?{score:o,answering:r}:{score:o}}var li=e=>e.naming!==null||B(e)>0||er(e)!==null;function ui(e,t){let n=[];if(e.phase!==`running`||e.paused||li(e))return n;for(e.dayMs+=t;!I(e)&&!li(e)&&e.dayMs>=P(e.day);)e.dayMs-=P(e.day),n.push(...si(e));return n}function di(e){e.seed=e.seed+0x6d2b79f5|0;let t=Math.imul(e.seed^e.seed>>>15,1|e.seed);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}var fi=(e,t)=>[e.learned,e.owned].some(e=>e.includes(t))||[e.acquired,e.cooldowns,e.contractBest].some(e=>t in e);function pi(e,t,n){if(fi(e,t))return e.learned.includes(t)?`discovered`:e.owned.includes(t)?`acquired`:`past`;let r=F(t);return r.role===`architecture`?lt(e).some(e=>e.cardId===t)?`published`:`unknown`:r.price!==void 0&&it(e).includes(r)?`sale`:(t in S?(n??U(e)).includes(t):me(e,r))?`open`:`unknown`}function mi(e,t){return g[t]?.repeat===`consume`?e.owned.includes(t)?`offer`:t in e.contractBest?e.task?.kind===`followup`&&e.task.cardId===t?`calling`:nn(e,t)?`settled`:`keen`:null:null}var hi=e=>h.filter(t=>e.learned.includes(t.output));function gi(e,t){let n=hi(e).find(e=>e.output===t);return n?[...gi(e,n.inputs[0]),n]:[]}var _i=[`architecture`,`hardware`,`dataset`],ea=[`knowledge-distillation`,`transfer-learning`],ta={train:_i,improve:[`model`,`method`]},na=e=>h.some(t=>t.inputs.includes(e)),ra=(e,t)=>na(t)&&h.filter(e=>e.inputs.includes(t)).every(t=>e.owned.includes(t.output)),ia=e=>ea.some(t=>e.owned.includes(t));function aa(e){let t=B(e);if(!t)return[];let n=z(e);return n.filter(t=>{let{model:r,score:i}=e.results[t];return n.some(n=>e.results[n].model===r&&e.results[n].score>i&&H(n)===H(t))}).sort((t,n)=>e.results[t].score-e.results[n].score).slice(0,t)}function oa(e,t,n){return V(n)?t===`improve`&&ia(e)?`model`:null:ea.includes(n)?t===`improve`?`method`:null:t===`train`?_i.find(e=>e===F(n).role)??null:null}var sa=(e,t,n)=>[...e.owned,...z(e).map(le)].filter(r=>oa(e,t,r)===n);function ca(e){let t=ea.filter(t=>e.owned.includes(t));return z(e).map(le).flatMap(n=>t.map(t=>{let r=gr(e,[n,t]);return{ids:[n,t],refusal:r.ok?null:r.reason}}))}function la(e,t,n){if(V(n)&&de(n)&&fe(n))return`This model is already distilled and fine-tuned.`;let r=oa(e,`improve`,n),i=t.filter(t=>oa(e,`improve`,t)!==r),a=ca(e).filter(({ids:e})=>[...i,n].every(t=>e.includes(t)));return a.some(({refusal:e})=>e===null)?null:a.length>1?V(n)?H(ue(n))?`A model can be distilled or fine-tuned, not both.`:ir(e,ue(n),`both copies`):`Every original model already has a ${n===ea[0]?`distilled`:`fine-tuned`} copy. Train a new or better model first.`:a[0]?.refusal??`You do not have everything this needs yet.`}function ua(e,t,n){let r=t===`train`?`improve`:`train`;return oa(e,t,n)?t:oa(e,r,n)?r:null}function da(e,t,n,r){let i=ua(e,t,r);if(!i)return null;let a=oa(e,i,r),o=[...n[i].filter(t=>oa(e,i,t)!==a),...n[i].includes(r)?[]:[r]];return{job:i,picks:{...n,[i]:ta[i].flatMap(t=>o.filter(n=>oa(e,i,n)===t))}}}var fa=e=>!ht(e)&&U(e).length>0,pa=e=>!tn(e),ma=`Your next question needs something that is not on sale yet. Keep an eye on the Toolkit.`,ha=(e,{cards:t,reach:n})=>t?t.some(t=>me(e,F(t))):n.what!==`datasets`||m.filter(t=>t.role===`dataset`&&me(e,t)).length>=n.least;function ga(e,t=`investigate`){let n=U(e),r=Object.entries(S).filter(([r])=>(t===`investigate`||na(r))&&!e.owned.includes(r)&&!n.includes(r)).map(([,e])=>e.needs);if(!r.length)return null;let i=r.find(t=>ha(e,t));return i?t===`design`?i.hint:i.nudge:ma}function*_a(e,t){let n=n=>{let r=t.filter(t=>!(t in e.results)&&e.owned.includes(t)&&F(t).role===n);return r.length?r:e.owned.filter(e=>F(e).role===n)},[r,i,a]=[n(`architecture`),n(`hardware`),n(`dataset`)];for(let n of r)for(let r of i)for(let i of a){let a=[n,r,i];if(!t.every(e=>a.includes(e)))continue;let o=gr(e,a);(o.ok||o.reason!==`These cards do not work together.`)&&(yield{ids:a,open:o.ok,fresh:o.ok&&!(o.project.kind===`train`&&e.archived.includes(o.project.key))})}}function eo(e,t=[]){let n=!1;for(let{open:r,fresh:i}of _a(e,t)){if(t.length?r:i)return!1;n=!0}return n}function to(e,t){if(e.job||I(e))return{roles:[],ids:[]};let n=new Set;for(let{ids:r,open:i}of _a(e,t))i&&r.forEach(e=>n.add(e));let r=[...n].filter(e=>!t.includes(e));return{roles:_i.filter(e=>r.some(t=>F(t).role===e)),ids:r}}function no(e,t){let n=n=>t.some(t=>oa(e,`improve`,t)===n),r=ta.improve.filter(e=>!n(e)),i=ca(e).filter(({ids:e,refusal:n})=>n===null&&t.every(t=>e.includes(t)));return{roles:r,ids:[...new Set(i.flatMap(({ids:e})=>e))].filter(e=>!t.includes(e))}}var ro=(e,t)=>e.owned.includes(t)&&fr(e,t),io=e=>e.owned.find(t=>ro(e,t));function ao(e){let t=t=>dr(e,t)[0].payout;return Object.keys(e.contractBest).filter(t=>mi(e,t)===`keen`).sort((e,n)=>t(n)-t(e))}function oo(e,t){let{distilled:n,requires:r,repeat:i}=g[t],a=cr(e,t),o=r??`model`,s=t=>z(e).filter(t).sort((t,n)=>e.results[n].score-e.results[t].score)[0];if(n){let t=s(e=>!H(e)),n=t?gr(e,[ea[0],le(t)]):null;if(n?.ok&&n.project.kind===`adapt`&&n.project.score>=a)return`Distill ${e.results[t].name} for this client.`}let c=s(t=>n?de(t):!r||e.results[t].model===r);if(!c)return n?`Distill a finished model for this client.`:`Train a ${o} first, then deliver it here.`;if(a>ur(t))return e.contractBest[t]<ur(t)?`You sold them a weaker model while your lab already had the best one possible.`:`You’ve taken this collaboration as far as current technology allows.`;let l=un(c),{ceiling:u}=_[l];return n?`Distill a stronger model to reach Index ${a}.`:a>u?`${F(l).label} has a ceiling of ${u}. A larger dataset would take a ${o} further.`:`They’ll ${i===`once`?`fund you`:t in e.contractBest?`buy again`:`buy`} when you have a ${o} at Index ${a} or higher.`}var so=e=>[e.cooldowns,e.contractBest].some(e=>Object.keys(e).length>0)||e.owned.some(e=>F(e).category===`business`),co=e=>so(e)||e.owned.some(e=>F(e).category===`research`&&!u.includes(e));function lo(e){if(e.phase===`opening`)return`train`;if(mr(e)&&!I(e)){if(io(e))return`sell`;if(pa(e))return`call`}return!co(e)&&fa(e)?`investigate`:!so(e)&&pa(e)?`call`:!e.task&&!te(e)&&!I(e)&&e.learned.length===0&&e.owned.some(t=>tr(e,t))?`combine`:null}function uo(e){return I(e)||e.phase===`opening`||e.task||te(e)?null:io(e)?`sell`:!e.job&&!eo(e)?`train`:ao(e).length>0?`followup`:lo(e)??(fa(e)?`investigate`:pa(e)?`call`:null)}var fo=`singularity-tycoon-`;function po(e){try{return localStorage.getItem(fo+e)}catch{return null}}function mo(e,t){try{localStorage.setItem(fo+e,t)}catch{}}function ho(e){let t=Number.parseFloat(po(e)??``);return t>0&&t<=1?t:.5}var go=matchMedia(`(prefers-reduced-motion: reduce)`),_o=po(`motion`),es=()=>_o===null?go.matches:_o===`reduced`;function ts(){document.documentElement.dataset.motion=es()?`reduced`:`full`}function ns(e){_o=e?`reduced`:`full`,mo(`motion`,_o),ts()}go.addEventListener(`change`,ts),ts();var rs=[`front`,`back`,`side`,`walk`,`mug`,`raise`,`sip`],is={computing:{x:605,y:484,pose:`back`},idle:{x:833,y:511,pose:`front`},research:{x:1050,y:493,pose:`typing`}},as=230,os=45,ss=[5e3,2e4];function cs(e,t){if(e===`research`){let e=Math.floor(t/160)%14;return e===1||e===3||e===6||e===8?`tap`:`typing`}if(e===`idle`){let e=t%23e3-12e3;if(e>=0&&e<2600)return e<500||e>=2100?`mug`:e<720||e>=1880?`raise`:`sip`}return is[e].pose}var ls=4,us=e=>JSON.stringify({version:ls,state:e});function ds(e){try{let t=JSON.parse(e);if(![2,3,ls].includes(t.version))return null;let n={goals:{},noticed:[],lab:r,acquired:{},dismissed:w.filter(e=>!e.opening&&O(e.published)<=t.state.day).map(e=>e.id),contractBest:{},contractBenchmark:{},answers:{},stock:[],shown:[],archived:[],crowded:!1,indexSeen:0,...t.state},i=new Map([[`angel-investor`,`friends-and-family`],[`supplier-partnership`,`local-hardware-contact`],[`seed-round`,`incubator-grant`]]);for(let e of[`owned`,`claimed`])n[e]=n[e].map(e=>i.get(e)??e);_s(n.acquired)&&(n.acquired=Object.fromEntries(Object.entries(n.acquired).map(([e,t])=>[i.get(e)??e,t]))),ms(n),delete n.freeCard,n.speed===4&&(n.speed=2);for(let e of[`noticed`,`stock`,`shown`])Array.isArray(n[e])&&(n[e]=n[e].map(ps));n.monthCloudBill??=on(n),n.dismissed=n.dismissed.filter(e=>e!==`paper-adamw`);let a=new Map([[`Lumen`,`Googol Labs`],[`Vale`,`OpenMind`]]);Array.isArray(n.prizeWins)&&(n.prizeWins=n.prizeWins.map(e=>_s(e)&&gs(e.winner)?{...e,winner:a.get(e.winner)??e.winner}:e)),t.version<4&&Array.isArray(n.prizeWins)&&(n.prizeWins=n.prizeWins.filter((e,t)=>t!==1));let o=e=>m.some(t=>t.id===e&&t.category===`research`);for(let e of[`stock`,`shown`])Array.isArray(n[e])&&(n[e]=n[e].filter(e=>e!==`adamw`&&!o(e)));if(n.task?.kind===`discover`&&[`research`,`engineering`].includes(n.task.category)){let{category:e,started:t,finishes:r}=n.task,[i]=e===`research`?U(n):[];n.task=i?{kind:`investigate`,cardId:i,started:t,finishes:r}:null}if(!fc(n))return null;let s=n.task;if(s?.kind===`combine`&&!s.inputs){let e=h.find(e=>e.output===s.output).inputs;e.every(e=>n.owned.includes(e))&&(s.inputs=[...e])}n.phase===`finished`&&n.day<k&&(n.phase=`running`);let c=n.job;return c?.payout!==void 0&&(n.phase===`running`&&(n.cash+=c.payout,n.earned+=c.payout),delete c.payout),t.version===2&&fs(n),{...n,paused:!0}}catch{return null}}function fs(e){e.cash*=10,e.earned*=10}var ps=e=>f[e]?.length===1?f[e][0]:e;function ms(e){if(e.task?.kind===`study`){if(!oc(e.task.cardId))throw Error(`Not a design`);e.owned.includes(e.task.cardId)||e.owned.push(e.task.cardId),e.acquired[e.task.cardId]??=e.day,e.task=null}for(let[t,n]of Object.entries(f)){if(e.owned.includes(t)&&e.owned.push(...n.filter(t=>!e.owned.includes(t))),t in e.acquired)for(let r of n)e.acquired[r]=Math.min(e.acquired[r]??1/0,e.acquired[t]);delete e.acquired[t]}e.owned=e.owned.filter(e=>!ac(e)),e.learned=e.learned.filter(e=>!ac(e));let{task:t,job:n}=e;t?.kind===`combine`&&(ac(t.output)?e.task=null:t.inputs&&=t.inputs.map(e=>f[e]?.[0]??e)),t?.kind===`investigate`&&(t.cardId=ps(t.cardId),e.owned.includes(t.cardId)&&(e.task=null)),n?.kind===`train`&&(n.risk??=function(e){let t=e.split(`+`),n=t.includes(`dropout`)||!t.some(e=>e===`transformer`||e===`optimized-transformer`);return Math.max(5,Math.max(...t.map(e=>l[e]??0))-(n?25:0)-(t.includes(`adamw`)?15:0))}(n.key))}var hs=Number.isInteger,gs=e=>typeof e==`string`,_s=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ec=e=>hs(e)&&e>=0,tc=e=>m.some(t=>t.id===e),nc=e=>m.some(t=>t.id===e&&t.price!==void 0),rc=e=>tc(e)&&g[e]?.repeat===`consume`,ic=e=>t=>gs(t)&&Object.hasOwn(e,t),ac=ic(f),oc=e=>ac(e)||m.some(t=>t.id===e&&t.role===`architecture`),sc=e=>h.some(t=>t.output===e),cc=e=>typeof e==`string`&&e.split(`+`).every(e=>tc(e)||ac(e)),lc=e=>typeof e==`string`&&cc(e.replace(/^(distill:|finetune:((reviews|wiki-news):)?)+/,``)),uc=e=>e===`You`||v.some(t=>t.lab===e),dc=(e,t)=>Array.isArray(e)&&e.every(t)&&new Set(e).size===e.length;function fc(e){return gs(e.lab)&&e.lab.trim()!==``&&e.lab.length<=24&&[`running`,`bankrupt`,`finished`].includes(e.phase)&&ec(e.day)&&e.day<=k&&Number.isFinite(e.dayMs)&&e.dayMs>=0&&[1,2].includes(e.speed)&&hs(e.cash)&&hs(e.earned)&&hs(e.seed)&&hs(e.monthCloudBill)&&e.monthCloudBill>=0&&ec(e.indexSeen)&&dc(e.owned,tc)&&dc(e.claimed,tc)&&dc(e.learned,sc)&&dc(e.stock,nc)&&dc(e.shown,nc)&&dc(e.dismissed,e=>w.some(t=>t.id===e))&&dc(e.noticed,e=>ic(S)(e)||nc(e))&&_s(e.acquired)&&_s(e.cooldowns)&&_s(e.contractBest)&&_s(e.contractBenchmark)&&_s(e.results)&&[...Object.entries(e.acquired),...Object.entries(e.cooldowns)].every(([e,t])=>tc(e)&&ec(t))&&[...Object.entries(e.contractBest),...Object.entries(e.contractBenchmark)].every(([e,t])=>rc(e)&&hs(t)&&t>0)&&Object.entries(e.results).every(([e,t])=>lc(e)&&gs(t.model)&&gs(t.name)&&hs(t.score)&&(H(e)?t.runs===0:hs(t.runs)))&&dc(e.archived,ic(e.results))&&typeof e.crowded==`boolean`&&e.prizeWins.length<=b.length&&e.prizeWins.every(e=>uc(e.winner)&&ec(e.day))&&_s(e.answers)&&Object.entries(e.answers).every(([e,t])=>v.some(t=>t.date===e)&&ec(t))&&_s(e.goals)&&Object.entries(e.goals).every(([e,t])=>x.some(t=>t.id===e)&&ec(t))&&(e.naming===null||Object.hasOwn(e.results,e.naming))&&(e.task===null||ec(e.task.started)&&ec(e.task.finishes)&&e.task.started<e.task.finishes&&mc(e.task,e))&&(e.job===null||gs(e.job.model)&&[e.job.started,e.job.setupEnds,e.job.finishes,e.job.run,e.job.score,e.job.payout??0].every(ec)&&(e.job.kind===`adapt`?lc(e.job.key)&&!!H(e.job.key)&&e.job.run===0&&!e.job.payout&&e.job.started===e.job.setupEnds&&e.job.finishes===e.job.started+o.days&&e.job.choice===void 0:e.job.kind===`train`&&cc(e.job.key)&&e.job.key.split(`+`).some(ic(_))&&e.job.run>=1&&e.job.started<e.job.setupEnds&&e.job.setupEnds<e.job.finishes&&ec(e.job.risk)&&e.job.risk<=100&&(e.job.choice===void 0||pc(e.job))))}function pc({choice:e,setupEnds:t,finishes:n}){return _s(e)&&[`stop`,`finish`,`push`].includes(e.kind)&&ec(e.planned)&&e.planned>t&&(e.kind!==`push`||n>e.planned)&&(e.overfit===void 0||e.overfit===!0&&e.kind===`push`)}function mc(e,{owned:t,contractBest:n}){if(e.kind===`combine`){let{inputs:n,output:r}=e;return n===void 0?sc(r):dc(n,e=>gs(e)&&t.includes(e))&&h.some(e=>e.output===r&&e.inputs.length===n.length&&e.inputs.every(e=>n.includes(e)))}return e.kind===`investigate`?ic(S)(e.cardId):e.kind===`followup`?rc(e.cardId)&&ic(n)(e.cardId)&&!t.includes(e.cardId):e.kind===`discover`&&e.category===`business`}var hc={research:`Research`,engineering:`Engineering`,business:`Business`},gc=`${o.fineTunePayoutPercent-100}%`,_c={architecture:`Architecture`,technique:`Recipe piece`,hardware:`Hardware`,storage:`Storage`,dataset:`Dataset`,grant:`Grant`,connection:`Investor`,contract:`Client`,partnership:`Discount`,funding:`Funding`};function el(e){return e.upgrade?`Lab upgrade`:ea.includes(e.id)?`Model improver`:_c[e.role]}var W=e=>document.querySelector(e);function G(e,t={},...n){let r=Object.assign(document.createElement(e),t);return r.append(...n),r}function K(e){let t=`http://www.w3.org/2000/svg`,n=document.createElementNS(t,`svg`);n.setAttribute(`class`,`icon`),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(t,`use`);return r.setAttribute(`href`,`#icon-${e}`),n.append(r),n}var q=e=>`${e<0?`−`:``}$${Math.abs(e).toLocaleString(`en-US`)}`,J=e=>D(e).toLocaleDateString(`en-US`,{timeZone:`UTC`,month:`short`,day:`numeric`,year:`numeric`}),tl=(e,t=`long`)=>D(e).toLocaleDateString(`en-US`,{timeZone:`UTC`,month:t,year:`numeric`}),nl=tl(k),Y=e=>`${e} day${e===1?``:`s`}`;function rl(e,t){let n=oe(e,t);return!n||t>k?``:`${n.days===0?`just ahead of`:`${Y(Math.abs(n.days))} ${n.days>0?`before`:`after`}`} ${n.lab}’${n.lab.endsWith(`s`)?``:`s`} release`}function il(e){let t=e.findIndex(e=>e.lab===`You`);return t<0?null:`${t+1} of ${e.length}`}function al(e){return e.kind===`followup`?`Call · ${F(e.cardId).label.replace(/ (Contract|Commission)$/,``)}`:{investigate:`Investigating`,combine:`Designing`,discover:`On the phone`}[e.kind]}var ol=({timePercent:e,saferBy:t,scorePercent:n})=>n?[`Singularity Index`,`+${n-100}%`]:e?[`Training time`,`−${100-e}%`]:[`Overfitting risk`,`−${t} points`],X=e=>e.painted?[G(`img`,{src:`./art/cards/${e.id}.webp`,alt:``,draggable:!1})]:[],sl=e=>{let t=_[e];return t?[G(`span`,{className:`potential`},G(`b`,{},`Dataset ceiling ${t.ceiling}`))]:[]},cl=e=>G(`small`,{},K(e),hc[e]),ll=(e,t)=>e.category===`engineering`?tl(O(e.available),t):null,ul=(e,t)=>t===`unknown`?ll(e)?`Not out yet`:`Unknown`:t===`published`?`Published`:e.category===`research`?`Open idea`:`Out now`;function dl(e,t,n){let r=pi(e,t.id,n),i=G(`button`,{type:`button`,className:`tile ${t.category} ${r}`,value:t.id});if(r===`unknown`||r===`open`||r===`published`){let e=ul(t,r),n=r===`unknown`,a=n?ll(t,`short`):e;return i.ariaLabel=`Undiscovered ${hc[t.category]} card, ${n&&a?`comes out in ${ll(t)}`:e.toLowerCase()}`,i.append(K(!n&&t.category===`research`?`book`:`lock`),G(`b`,{},`?`),...a?[G(`small`,{},a)]:[]),i}let a=mi(e,t.id),o=r===`sale`?ot(e,t):0,s=o>e.cash,c=a?{offer:`waiting for a model`,calling:`on the phone`,keen:`would pay for a better model`,settled:`past client`}[a]:{acquired:`owned`,discovered:`you worked this out`,past:`previously held`,sale:`on sale for ${q(o)}${s?`, ${q(o-e.cash)} short`:``}`}[r];return i.ariaLabel=`${t.label}, ${c}`,i.title=c[0].toUpperCase()+c.slice(1),i.append(...X(t),G(`span`,{},G(`strong`,{},t.label),...r===`past`||o?[]:[K(`check`)])),o&&i.append(G(`i`,{className:s?`price short`:`price`},q(o))),a&&(i.dataset.client=a),a===`keen`&&i.append(G(`i`,{className:`ring`},K(`phone`))),i}var fl={"Text Generator":`text`,"Sentiment Classifier":`sentiment`,"Translation Model":`translation`},pl=e=>G(`img`,{src:`./art/collection/disk-${fl[e]}.webp`,alt:``,draggable:!1}),ml=(e,t)=>[pl(e.results[t].model),...e.results[t]===R(e)?[G(`i`,{className:`best`,title:`Your best model`})]:[],G(`span`,{className:`seals`},...de(t)?[G(`i`,{className:`distilled`,title:`Distilled`})]:[],...fe(t)?[G(`i`,{className:`tuned`,title:`Fine-tuned · +${gc} client pay`})]:[])];function hl(e,t){return[G(`strong`,{className:e.length>26?`longest`:e.length>16?`long`:e.length>11?`medium`:``,title:e},G(`span`,{},e)),G(`b`,{},`Index ${t}`)]}function gl(e,t){let n=e.results[t];return G(`button`,{type:`button`,className:`disk model${e.archived.includes(t)?` archived`:``}`,value:le(t),ariaLabel:[n.name,`Index ${n.score}`,n.model,H(t),n===R(e)&&`your best model`,e.archived.includes(t)&&`archived`].filter(Boolean).join(`, `)},...ml(e,t),...hl(n.name,n.score))}function _l(e,t){let[n,r]=[e.getBoundingClientRect(),t.getBoundingClientRect()];return e.animate([{transform:`none`},{transform:`translate(${r.left+r.width*.2-n.left}px, ${r.top-n.top}px) scale(${r.width*.6/n.width})`,opacity:.3}],{duration:360,easing:`ease-in`,fill:`forwards`})}var eu=e=>G(`dl`,{},...e.flatMap(([e,t])=>[G(`dt`,{},e),G(`dd`,{},t)])),tu=e=>G(`div`,{className:`pays`},...e.map(([e,t])=>G(`p`,{},G(`small`,{},`${e} `),G(`strong`,{},t))));function nu(e,t){let n=e.contractBest[t];if(n===void 0)return[];if(cr(e,t)>ur(t))return[[`Previous delivery`,String(n)]];let{cash:r,perPoint:i}=g[t];return[[`Previous delivery`,String(n)],[`Required Index`,`${cr(e,t)}+`],[`Base payment`,q(r)],[`Improvement bonus`,`${q(i)}/point`]]}var ru=e=>e===`hardware`?`Choose hardware`:`Choose ${e===`architecture`?`an`:`a`} ${e}`;function iu(e,t,n){let r=V(t)?null:F(t),i=r?null:e.results[ue(t)],a=r?r.label:i.name,o=i?[H(ue(t)),i.model].filter(Boolean).join(` `):``;return G(`button`,{type:`button`,className:`slot `+(r?.category??`model`),value:t,onclick:n,title:`Remove ${a}${o?` · `+o:``}`,ariaLabel:`Remove ${a} from project`},...r?X(r):[G(`span`,{className:`model-score`},String(i.score),G(`small`,{},o))],G(`strong`,{},a))}var au=(e,[t,n,r,i,a=0])=>(e.style.cssText=`left:calc(${t}*var(--u));top:calc(${n}*var(--u));width:calc(${r}*var(--u));height:calc(${i}*var(--u));rotate:${a}deg`,e);function ou(e){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`class`,`lines`),t.setAttribute(`viewBox`,`0 0 1672 941`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=e,t}var su=(e,t,n)=>Object.entries(t).map(([t,r])=>au(dl(e,F(t),n),r)),cu={transformer:[106,324,188,258],"causal-pretraining":[406,245,187,131],"gpt-decoder":[682,245,190,131],"masked-pretraining":[406,388,187,131],"bert-encoder":[682,388,190,131],"text-to-text-pretraining":[406,531,187,131],"t5-encoder-decoder":[682,531,190,131],"decoder-scaling":[984,252,191,150],"gpt2-decoder":[984,460,191,152],adam:[78,725,166,179],dropout:[264,725,165,179],"mixed-precision":[447,725,162,179],"subword-tokenization":[628,725,162,179],"knowledge-distillation":[837,725,175,179],"transfer-learning":[1032,725,178,179]};function lu(e,t){let[n,r,i,a]=cu[e],[o,s,c,l]=cu[t],u=n+i,d=r+a/2,f=s+l/2;if(o<u)return`M${o+c/2} ${r+a}V${s-7}m-7-8 7 8 7-8`;let p=`H${o-7}m-8-7 8 7-8 7`;if(s<d&&d<s+l)return`M${u} ${d}${p}`;let m=(u+o)/2,h=Math.sign(f-d)*16;return`M${u} ${d}H${m-16}q16 0 16 ${h}V${f-h}q0 ${h} 16 ${h}${p}`}var uu=(e,t,n,r,i)=>{let a=m.filter(e=>n.includes(e.role)).sort((e,t)=>e.available.localeCompare(t.available)),o=1514,s=(o-18*(a.length-1))/a.length,c=Object.fromEntries(a.map(({id:e},t)=>[e,[79+t*(s+18),r,s,250]]));return n=>[au(G(`h3`,{className:`shelf`},K(t),e,G(`small`,{},`${a.filter(e=>n.owned.includes(e.id)).length} of ${a.length} owned`)),[79,i,o,44]),...su(n,c)]},du=[uu(`Hardware`,`engineering`,[`hardware`,`storage`],264,208),uu(`Datasets`,`dataset`,[`dataset`],599,553)],fu=e=>du.flatMap(t=>t(e)),pu=[228,565].flatMap(e=>[142,498,855].map(t=>[t,e,296,287])),mu=pu.length,hu=(e,t)=>t.map((t,n)=>au(gl(e,t),pu[n])),gu={"friends-and-family":[66,293,180,236,-3],"incubator-grant":[269,296,177,232,2],"local-hardware-contact":[90,648,198,232,-2],"research-grant":[337,688,192,203,1],"translation-contract":[672,300,168,225,-1],"localization-contract":[859,300,168,225,1],"review-contract":[1046,300,168,225],"copywriting-contract":[672,618,168,225,-1],"on-device-contract":[859,618,168,225,1],"archive-contract":[1046,618,168,225,.5]},_u={Funding:[177,219,202,55,2],Partners:[122,577,186,49,-2],Grants:[355,628,154,45,1],Clients:[864,218,187,52,-1]},ed={funding:[`M378 254C480 262 505 350 540 430`,`M306 602C400 614 470 590 530 529`,`M516 760C582 748 570 641 570 561`],clients:[`M868 258C700 261 647 286 585 415`,`M895 662C814 554 713 605 611 521`]},td={research:{tab:`Research`,title:`Research tree`,render:function(e){let t=hi(e).flatMap(({inputs:[e,t],output:n})=>[lu(e,t),lu(t,n)].map(e=>({d:e,output:n}))),n=(e,t,n,r)=>au(G(`h3`,{className:`aside`},e),[t,n,r,34]);return[ou(t.map(({d:e})=>`<path d="${e}"/>`).join(``)+t.map(({d:e,output:t})=>`<path class="gold" data-output="${t}" d="${e}"/>`).join(``)+`<path class="doodle" d="M1196 616q2 14 15 17-13 3-15 17-3-14-15-17 12-3 15-17ZM1177 620l-5-5M1174 645l-6 3M1213 618l4-5M1215 646l5 3"/>`),n(`Foundation`,98,186,227),n(`Pretraining`,385,186,228),n(`Architecture`,680,186,225),n(`Scaling`,989,186,218),n(`Optional lab upgrades`,76,670,704),n(`Model improvers`,813,670,394),...su(e,cu,U(e))]}},engineering:{tab:`Toolkit`,title:`Engineering toolkit`,render:fu},business:{tab:`Network`,title:`Business network`,render:e=>[ou(Object.entries(ed).flatMap(([e,t])=>t.map(t=>`<g class="${e}"><path d="${t}"/><path d="${t}"/></g>`)).join(``)),au(G(`figure`,{className:`polaroid`},G(`figcaption`,{},`Your lab`)),[449,344,226,257]),...Object.entries(_u).map(([e,t])=>au(G(`h3`,{className:`group`},e),t)),...su(e,gu)]}},nd=(e,t)=>m.filter(n=>n.category===t&&fi(e,n.id)).sort((t,n)=>(e.acquired[n.id]??0)-(e.acquired[t.id]??0))[0]?.id??m.find(e=>e.category===t).id,rd={train:`Train a model`,improve:`Improve a model`},id=e=>G(`dl`,{},...e.map(([e,t])=>G(`div`,{},G(`dt`,{},e),G(`dd`,{},t))));function ad(e,t){let n=[],r=g[t.id],s=_[t.id];if(t.role===`hardware`&&n.push([`Index`,`${(t.scorePercent??100)/100}×`],...t.timePercent?[ol({timePercent:t.timePercent})]:[],[t.cloud?`Bill while used`:`Monthly bill`,q(i+(a[t.id]??0))]),t.role===`architecture`&&n.push([`Trains`,t.trains?.join(`, `)??`Every model type`],...t.scorePercent?[[`Index`,`+${t.scorePercent-100}%`]]:[]),t.upgrade&&n.push(ol(t.upgrade)),t.id===`knowledge-distillation`||t.id===`transfer-learning`){let e=t.id===`knowledge-distillation`;n.push([`Needs`,`Original model`],[`PC time`,Y(o.days)],e?[`Index`,`${o.distillPercent}%`]:[`Client pay`,`+${gc}`])}if(s){let{unit:e,count:r}=s.duration;n.push([`Trains`,s.model],[`Index`,String(s.score)],[`Training time`,e===`days`?Y(r):`${r} month`],[`Dataset ceiling`,String(s.ceiling)],[`Overfitting risk`,`${l[t.id]}%`])}return r&&n.push(...od(e,t.id),[`Pays`,q(r.cash)+(r.perPoint?` + ${q(r.perPoint)}/point`:``)]),t.modelSlots&&n.push([`Model slots`,`+${t.modelSlots}`],e.owned.includes(t.id)?[`Your lab has`,String(re(e))]:[`Your lab would have`,String(re(e)+t.modelSlots)]),t.hardwareDiscount&&n.push([`Hardware price`,`−${t.hardwareDiscount}%`]),t.grant&&n.push([`Pays`,q(t.grant.cash)],[`Returns`,t.id in e.cooldowns?M(e.cooldowns[t.id]):`After ${t.grant.cooldownMonths} months`]),n}function od(e,t){let{distilled:n,requires:r,minScore:i}=g[t],a=nu(e,t);return a.length?a.slice(0,2):[[`Needs`,n?`Distilled model`:r??`Any model`],...i?[[`Minimum Index`,String(i)]]:[]]}function sd(e){let t=[`architecture`,`hardware`,`dataset`,`technique`],n=pe(e.slice(e.lastIndexOf(`:`)+1)).map(F),r=pe(e).slice(0,-n.length).map(F).reverse();return{training:n.sort((e,n)=>t.indexOf(e.role)-t.indexOf(n.role)),after:r}}var cd=e=>w.find(t=>t.cardId===e.id);function ld(e,t){let n=t===`unknown`;if(e.category===`business`)return n?`Nobody is calling about this yet.`:`Someone new may answer. Make a call at the research desk.`;if(e.category===`engineering`)return n?`Comes out in ${ll(e)}.`:`Not on sale this month.`;if(e.role===`architecture`)return n?`Nobody has published this yet. You could get there first.`:cd(e).summary;let{question:r,needs:i}=S[e.id];return n?i.hint:`${r} Investigate it at the research desk.`}function ud(e,t){let{reach:n,track:r}=S[t]?.needs??{};if(!n||!r)return[];let i=ge(e)[n.what];return[G(`h4`,{},`Research experience`),id([[r,n.what===`index`?String(i):`${i} / ${n.least}`]])]}function dd(e){let{reader:t}=e,n=G(`aside`,{className:`inspector`,ariaLabel:`Selected card`,ariaLive:`polite`}),r=(e,t,n=!1,r=``)=>G(`button`,{type:`button`,className:`view pick`,disabled:n,title:r,onclick:t},e),i=t=>!e.isChoosing()&&!V(t)&&F(t).category===`engineering`;function a(t,n){let a=e.refusal(t,n);if(e.isChoosing())return e.canChoose(t,n)?r(`Choose`,()=>e.onChoose(n),a!==null,a??``):null;if(i(n))return null;let c=e.use(t,n);if(a&&!e.remark(t,n))return null;if(c){let i=mt(t);return i?r(L(t)?`PC busy`:`You are busy`,()=>{},!0,i):r(e.picked().includes(n)?`Remove`:c===e.job()?`Add to tray`:rd[c],()=>e.onTogglePick(n),a!==null,a??``)}return o(t,n)?s(t,n,`Design`,`view pick`):null}let o=(e,t)=>!I(e)&&!V(t)&&e.owned.includes(t)&&na(t);function s(t,n,r,i){let a=ht(t);return G(`button`,{type:`button`,className:i,disabled:a!==null,title:a??`Design a model architecture at the research desk`,onclick:()=>e.onCombine(n)},r)}let c=(e,t,n,r=!1)=>[G(`span`,{},e.results[t].name,G(`small`,{},`Index ${e.results[t].score}${r&&fe(t)?` · +${gc}`:``}`)),...n===void 0?[]:[G(`b`,{},q(n))]];function l(t,i){let a=dr(t,i),o=sr(t,i),s=g[i].repeat===`consume`,l=a[0],u=G(`p`,{className:`note limit`},o>=ur(i)?`Your lab already has the best possible model at Index ${o}. Delivering a weaker one will leave no further order.`:`Your lab already has a model at Index ${o}. The next order will require ${o+1} or higher.`),d=()=>`Deliver · ${q(l.payout)}`,f=r(d(),()=>{e.onDeliver([i,le(l.key)])&&(e.onMutate(i,{focusTab:!0}),n.querySelector(`.body > :last-child`).before(G(`p`,{className:`note`},`You delivered ${t.results[l.key].name} and earned ${q(l.payout)}.`)))}),p=(e,t)=>{l=e,f.textContent=d(),u.remove(),g[i].repeat!==`once`&&e.score!==o&&(t.after(u),u.scrollIntoView({block:`nearest`}))},m=a.map(e=>G(`label`,{},G(`input`,{type:`radio`,name:`delivery`,checked:e===l,onchange:t=>p(e,t.target.parentElement)}),...c(t,e.key,e.payout,s)));return{list:[G(`h4`,{},`Your models`),G(`div`,{className:`offer`},...m)],button:f}}function u(t,n){let i=mi(t,n),a=id(od(t,n)),o=dr(t,n)[0],s=g[n].repeat===`consume`,u=e=>G(`p`,{className:`note`},e),d=(e,n,r)=>[G(`h4`,{},e),G(`div`,{className:`offer`},G(`p`,{},...c(t,n,r,s)))];if(I(t))return{body:[a],button:null};if(i===`calling`){let{started:e,finishes:n}=t.task,r=G(`i`,{className:`bar`},G(`i`));return r.firstElementChild.style.transform=`scaleX(${(t.day-e)/(n-e)})`,{body:[a,G(`h4`,{},`On the phone`),G(`p`,{className:`call`},G(`b`,{},`${Y(n-t.day)} left`),`Done ${M(n)}`,r),u(`Network opens when they are ready for your delivery.`)],button:null}}if(o&&t.owned.includes(n)){let{list:e,button:r}=l(t,n);return{body:[a,...e],button:r}}if(o){let i=nn(t,n),s=ht(t);return{body:[a,...d(`Better model`,o.key,o.payout),u(i??(s?`${s} You can call after that.`:`An estimate. You choose the model after the call.`))],button:i?null:r(`Call client · ${Y(7)}`,()=>e.onCall(n),s!==null,s??``)}}if(n in t.contractBest&&cr(t,n)>ur(n))return{body:[a,t.contractBest[n]<ur(n)?G(`h4`,{},`No further orders`):G(`p`,{className:`active`},K(`check`),`Best possible model delivered`),u(oo(t,n))],button:null};let[f]=z(t).filter(e=>!or(n,e,t.results[e])).sort((e,n)=>t.results[n].score-t.results[e].score);return{body:[n in t.contractBest?a:id(ad(t,F(n))),...f?d(`Your best match`,f):[],u(oo(t,n))],button:null}}let d=t=>e.isPopup()&&t.category===`engineering`,f=e=>d(e)?[G(`p`,{className:`about`},e.info)]:[];function p(e,t,n,r){let i=e.role===`hardware`?e.cloud?`Cloud hardware`:`Local hardware`:el(e);_(`engineering ${t.toLowerCase()}`,`${i} · ${t}`,e.label,X(e)[0],n,void 0,r)}function m(t,n){let i=[id(ad(t,n)),...f(n)];if(I(t))return{body:i,button:null};let a=ot(t,n),o=st(t,n.id),s=sn(t),c=t.cash-a,l=`Your next ${q(s)} bill is due ${M(N(t.day))}.`,u=t.phase===`opening`?o:o?`${o} ${l}`:c<s?`This leaves you ${q(c)}. ${l}`:null;return{body:[...i,...u?[G(`p`,{className:`note limit`},u)]:[]],button:r(`Buy · ${q(a)}`,()=>{e.onBuy(n.id)&&e.onMutate(n.id,{bought:!0})},o!==null,o??``)}}function _(e,t,r,i,a,o,s=null,c){n.className=`inspector ${e}`;let l=o?[G(`button`,{type:`button`,className:`view`,onclick:o[1]},o[0])]:[];s&&l.push(s),n.replaceChildren(G(`p`,{className:`eyebrow`},t),G(`h3`,{className:r.length>30?`long longest`:r.length>17?`long`:``},G(`span`,{},...r.split(` `).flatMap(e=>[G(`span`,{},e),` `]))),...c?[G(`p`,{className:`subtitle`},c)]:[],G(`div`,{className:`art`},i),G(`div`,{className:`body`},...a),...l.length?[G(`div`,{className:`actions`},...l)]:[])}return{element:n,show:function(n){let r=e.state(),c=i(n)?null:e.remark(r,n),l=c?G(`p`,{className:e.refusal(r,n)?`note limit`:`note`},c):null;if(V(n)){let e=ue(n),i=r.results[e],{training:o,after:s}=sd(e),c=o.find(e=>e.role===`architecture`).label.replace(/(-style)? (Encoder|Decoder).*/,``),u=(e,t)=>G(`span`,{role:`listitem`,ariaLabel:t,title:t},...X(e)),d=r.archived.includes(e);return _(`model`,d?`Archived model`:`Model`,i.name,G(`div`,{className:`disk`},...ml(r,e)),[id([[`Singularity Index`,String(i.score)],[`Type`,i.model],[`Architecture`,c],...H(e)?[[`Variant`,H(e)]]:[],...fe(e)?[[`Client pay`,`+${gc}`]]:[]]),...d?[G(`p`,{className:`note`},s.length?`Make this copy again to use it.`:`Train these cards again to use it.`)]:[],...l?[l]:[...d?[]:[G(`p`,{className:`note`},`Trained with`)],G(`div`,{className:`ingredients`,role:`list`},...o.map(e=>u(e,e.label)),...s.map(e=>u(e,`Afterwards: ${e.label}`)))]],[`View model`,()=>t.readModel(e)],a(r,n))}let v=F(n),y=pi(r,n);if(y===`sale`){let{body:e,button:n}=m(r,v),i=[...e,...l?[l]:[]];return d(v)?p(v,`On sale`,i,n):_(v.category,`On sale`,v.label,X(v)[0],i,[`View card`,()=>t.readCard(v)],n,v.subtitle)}if(!fi(r,n)){let e=y===`unknown`,i=y===`published`&&cd(v);return _(v.category,ul(v,y),`Undiscovered`,G(`p`,{className:`locked`},K(!e&&v.category===`research`?`book`:`lock`)),[G(`p`,{className:`note`},ld(v,y)),...e?ud(r,n):[]],i?[`Read about it`,()=>t.readPaper(i.paper)]:void 0)}if(d(v))return p(v,`Owned`,[id(ad(r,v)),...f(v),...l?[l]:[]],a(r,n));let b=function(e,t){return t.category===`engineering`?``:e.claimed.includes(t.id)?`Round completed.`:h.some(e=>e.output===t.id)?`You have this one from a published paper. ${t.hint}`:t.hint}(r,v),x=y===`discovered`&&h.find(e=>e.output===n),S=g[n]&&!r.claimed.includes(n)&&(r.owned.includes(n)||n in r.contractBest)?u(r,n):null,C=v.role===`contract`?n in r.contractBest?`Returning client`:`New client`:el(v);_(v.category,C,v.label,X(v)[0],[...S?S.body:[id(ad(r,v))],...v.upgrade?[G(`p`,{className:`active`},K(`check`),`Active in every new run`)]:[],...S?[]:l?[l]:x?[G(`h4`,{},`Learned recipe`),G(`div`,{className:`recipe`},...x.inputs.map(F).map(e=>G(`figure`,{},...X(e),G(`figcaption`,{},e.label))))]:b?[G(`p`,{className:`note`},b)]:[],...v.role===`architecture`&&!e.isChoosing()&&o(r,n)?[s(r,n,`Design with it at the research desk ›`,`link`)]:[]],r.claimed.includes(n)||S&&!r.owned.includes(n)?void 0:[`View card`,()=>t.readCard(v)],S?S.button:a(r,n),v.subtitle)},empty:function(e,t,n,r,i){_(e,t,n,G(`p`,{className:`locked`},K(r)),[G(`p`,{className:`note`},i)])},clear:()=>n.replaceChildren(),focusAction:function(e=!1){let t=n.querySelector(e?`.pick:enabled`:`.pick`);return t?.focus(),t!==null}}}var fd=Object.keys(td);function pd(e){let{reader:t}=e,n=W(`#collection`),r=G(`main`,{id:`board`,tabIndex:-1}),i=G(`span`),a=G(`span`),o=G(`div`,{className:`current-project`,ariaLabel:`Project tray`,role:`group`}),s=G(`input`,{type:`search`}),c={},l=`research`,u=null,d=0,f=null;function p(t,n){return I(t)||!(V(n)?z(t).includes(ue(n)):t.owned.includes(n))?null:ua(t,e.job(),n)}let m=()=>l===`engineering`&&u!==`models`,h=t=>f?sa(t,e.job(),f):[],g=t=>it(t).map(e=>e.id).filter(n=>f&&oa(t,e.job(),n)===f),_=(e,t)=>V(t)||e.owned.includes(t)?e:{...e,owned:[...e.owned,t]},v=(t,n=e.picked())=>(e.job()===`train`?to:no)(t,n).ids;function y(t,n){let r=e.job()===`improve`?e.picked():[];return!r.includes(n)&&(f?e.job():p(t,n))===`improve`?la(t,r,n):null}let b=dd({state:e.state,reader:t,isChoosing:()=>f!==null,isPopup:m,canChoose:(e,t)=>h(e).includes(t),use:p,refusal:y,remark:function(t,n){if(!f)return e.job()===`improve`&&e.picked().length?y(t,n):null;if(e.job()===`improve`){let r=gr(t,[...e.picked(),n]);return y(t,n)??(r.ok&&r.project.kind===`adapt`?`This makes a ${H(r.project.key)} ${r.project.model} at Index ${r.project.score}${fe(r.project.key)?` (+${gc} client pay)`:``}.`:null)}let r=_(t,n);if(v(r).includes(n))return null;let i=[...e.picked(),n];return eo(r,i)?`You already trained ${i.length===3?`these cards.`:`everything ${i.length===1?`this card`:`these cards`} can make.`}`:v(r,[n]).length?`This does not work with the other cards in your project.`:`You do not have everything this needs yet.`},picked:e.picked,job:e.job,onTogglePick:e=>N(e),onChoose(t){U(),e.onChoose(t)},onCombine(t){U(),e.onCombine(t)},onDeliver:e.onDeliver,onCall(t){e.onCall(t)&&U()},onBuy:e.onBuy,onMutate(t,{bought:n=!1,focusTab:r=!1}={}){if(a.textContent=q(e.state().cash),he(),A.open)return ee(t);R(t);let i=n?P(t):null;(r||!b.focusAction(!0))&&(i??x[fd.indexOf(l)]).focus()}}),x=fd.map(e=>{let t=G(`button`,{type:`button`,role:`tab`,className:e,onclick:()=>de(e)},K(e),td[e].tab);return t.setAttribute(`aria-controls`,`board`),t}),S=G(`div`,{className:`tabs`,role:`tablist`,ariaLabel:`Collection`},...x),w=G(`span`),T=G(`button`,{type:`button`,className:`back`,onclick:U},K(`back`),w),E=G(`button`,{type:`button`,className:`shut`,ariaLabel:`Close`,onclick:L},K(`cross`)),D=G(`div`,{className:`panel`},E),k=(e,t,n)=>G(`button`,{type:`button`,className:`arrow`,ariaLabel:n,onclick:()=>te(e)},K(t)),A=G(`dialog`,{className:`details`,onclick:e=>{e.target===A&&L()}},k(-1,`back`,`Previous card`),D,k(1,`next`,`Next card`)),j=G(`div`,{className:`stage`},G(`header`,{},T,S,G(`p`,{className:`purse`},K(`calendar`),i,G(`i`),K(`wallet`),a),o),r,b.element,A);r.setAttribute(`role`,`tabpanel`);function M(){let t=e.state(),n=e.picked(),i=gr(t,n).ok;o.hidden=!n.length||f!==null,o.replaceChildren(...n.map(e=>iu(t,e,()=>N(e,!0))),G(`button`,{type:`button`,className:`review`,onclick:U},i?`Review project ›`:`Back to project ›`));let a=n.length||f?v(t):[],s=g(t),c=[...h(t),...s];for(let e of r.querySelectorAll(`button[value]`)){let r=e.value;if(e.disabled=f!==null&&!c.includes(r),e.classList.toggle(`refused`,f!==null&&!e.disabled&&y(t,r)!==null),s.includes(r)&&e.classList.toggle(`fits`,v(_(t,r)).includes(r)),e.disabled||!p(t,r))continue;let i=n.includes(r);e.classList.toggle(`picked`,i),e.classList.toggle(`fits`,a.includes(r)&&(f!==null||V(r)||F(r).category!==`engineering`)),e.title=i?`In your project`:``}}function N(t,n=!1){let r=b.element.contains(document.activeElement);p(e.state(),t)&&(e.onPick(t),M()),R(n?c[l]:t),n&&(o.querySelector(`button.slot`)??x[fd.indexOf(l)]).focus(),r&&b.focusAction()}let P=e=>r.querySelector(`button[value="${e}"]`);function ee(e,t=!1){R(e),b.show(e),A.ariaLabel=b.element.querySelector(`h3`).textContent,A.classList.toggle(`single`,r.querySelectorAll(`button[value]:enabled`).length<2);let n=!A.open;n&&A.showModal(),!n&&A.contains(document.activeElement)||t&&b.focusAction(!0)||E.focus()}function te(e){let t=[...r.querySelectorAll(`button[value]:enabled`)].map(e=>e.value);ee(t.at((t.indexOf(c[l])+e)%t.length))}function L(){A.close();let e=P(c[l]);e&&!f&&(e.ariaCurrent=`false`),e?.focus({preventScroll:!0})}function R(t){c[l]=t;for(let e of r.querySelectorAll(`button[value]`))e.ariaCurrent=String(e.value===t);let n=gi(e.state(),t).map(e=>e.output);for(let e of r.querySelectorAll(`.gold`))e.classList.toggle(`on`,n.includes(e.dataset.output));m()||b.show(t)}function ne(e){let n=lt(e);return[G(`p`,{},`Real papers behind your cards, and the ones announced so far. Reading is optional and never costs game time.`),G(`div`,{className:`cards papers`},...Object.entries(C).filter(([t])=>n.some(e=>e.paper===t)||ct(e,t)&&ft(e,t).length>0).sort(([,e],[,t])=>e.year-t.year).map(([e,r])=>{let i=n.find(t=>t.paper===e);return G(`article`,{className:`card research`},G(`strong`,{},r.title),G(`span`,{},t.credit(e)),...i?[G(`span`,{},i.summary)]:[],G(`em`,{},i?`Published ${J(O(i.published))}`:`Cited by your cards`),G(`div`,{className:`links`},G(`button`,{type:`button`,ariaLabel:`Learn more about ${r.title}`,onclick:()=>t.readPaper(e)},`Learn more`),t.paperLink(e)))}))]}let B=(e,t)=>Object.entries(e.results).filter(([n,r])=>(!f||!e.archived.includes(n))&&`${r.name} ${r.model} ${H(n)} ${e.archived.includes(n)?`archived `:``}model`.toLowerCase().includes(t)).sort(([t,n],[r,i])=>Number(e.archived.includes(t))-Number(e.archived.includes(r))||i.score-n.score).map(([e])=>e);function ie(e,t){let n=[...[...new Set([...e.owned,...Object.keys(e.acquired),...Object.keys(e.cooldowns),...it(e).map(e=>e.id)])].map(F).filter(e=>`${e.label} ${e.subtitle??``} ${el(e)} ${e.info} ${e.hint} ${e.category} ${e.role} ${e.tier}`.toLowerCase().includes(t)).map(t=>dl(e,t)),...B(e,t).map(t=>gl(e,t))];return[n.length?G(`div`,{className:`found`},...n):G(`p`,{},`No cards match.`)]}function ae(e,t){let n=B(e,t);if(!n.length)return[G(`p`,{className:`bare`},t?`No models match.`:`Your shelves are ready. Finish a training run and its best model is kept here on a disk.`)];let i=Math.ceil(n.length/mu);d=Math.min(Math.max(d,0),i-1);let a=(e,t)=>G(`button`,{type:`button`,className:e<0?`previous`:`next`,ariaLabel:t,disabled:d+e<0||d+e>=i,onclick:()=>function(e){d+=e,he(),se();let t=r.querySelector(`.pager`);(t.querySelector(e<0?`.previous:enabled`:`.next:enabled`)??t.querySelector(`button:enabled`)).focus()}(e)},K(`back`));return[...f?[]:[G(`p`,{className:`slots-used`},`${z(e).length} of ${re(e)} slots used`)],...hu(e,n.slice(d*mu,(d+1)*mu)),...i>1?[G(`nav`,{className:`pager`,ariaLabel:`Shelves`},a(-1,`Previous shelves`),G(`span`,{ariaLive:`polite`},`${d+1} of ${i}`),a(1,`Next shelves`))]:[]]}function oe(e){let t=[...h(e).sort((t,n)=>(e.acquired[n]??0)-(e.acquired[t]??0)),...g(e)],n=t.find(t=>v(_(e,t)).includes(t))??t[0];n?R(n):b.empty(l,f,`Nothing fits yet`,`lock`,`You have no ${f} for this job yet.`)}function se(){let t=r.querySelector(`button[value].fits`)??r.querySelector(`button[value]`);t?R(t.value):Object.keys(e.state().results).length||b.empty(`model`,`Model`,`No models yet`,`model`,`Train one at the computing desk with an architecture, hardware and a dataset.`)}function ce(e){if(m()){let[t]=at(e);t&&R(t);return}let t=c[l];R(t&&!V(t)&&F(t).category===l&&(fi(e,t)||pi(e,t)===`sale`)?t:nd(e,l))}function le(){let t=m()?at(e.state()):[];t.length&&e.onNotice(t)}function de(t,n=null){u=n,d=0,l=t,s.value=``;let r=e.state();i.textContent=J(r.day),a.textContent=q(r.cash),j.dataset.tab=l;for(let e of x){let t=e.classList.contains(l);e.ariaSelected=String(t),e.tabIndex=t?0:-1}he(),u===`models`?se():f?oe(r):ce(r),le()}let pe=(e,t,n)=>G(`button`,{type:`button`,className:`toggle`,ariaExpanded:String(u===e),onclick:()=>{me(u===e?null:e)}},K(t),n);function me(t){u=t,s.value=``,d=0,he(),t===`models`?se():!m()&&c[l]&&!V(c[l])?R(c[l]):ce(e.state()),le(),r.querySelector(`.toggle`)?.focus()}function he(){let t=e.state(),n=s.value.trim().toLowerCase(),i=document.activeElement===s,a=u===`models`,o=a?null:n?ie(t,n):u===`papers`?ne(t):null,c=f?ru(f):a?`Model collection`:td[l].title,d=f?[]:l===`research`?[pe(`papers`,`book`,`Papers`)]:l===`engineering`?[pe(`models`,`model`,`Models`)]:[];j.dataset.sheet=u??``,j.classList.toggle(`wide`,m()),D.contains(b.element)!==m()&&(m()?D:j).append(b.element),s.placeholder=a?`Search models`:`Search cards`,s.ariaLabel=a?`Search your models by name or type`:`Search your cards by name, text, category or tier`,r.setAttribute(`aria-label`,c),r.replaceChildren(G(`h2`,{id:`collection-title`},c),...f&&!a?[]:[G(`label`,{className:`search`},K(`search`),s)],...d,...o?[G(`section`,{className:`sheet`,tabIndex:-1},...o)]:a?ae(t,n):td[l].render(t)),M(),i&&s.focus()}s.addEventListener(`input`,()=>{d=0,he(),u===`models`?se():m()||R(c[l])}),r.addEventListener(`click`,e=>{let t=e.target.closest(`button[value]`);if(t?.value){if(m())return ee(t.value,e.detail===0);R(t.value),e.detail===0&&b.focusAction()}});function ge(e,t,n){let i=e=>{let t=e.getBoundingClientRect();return[t.x+t.width/2,t.y+t.height/2]},[a,o]=i(e),s=[...r.querySelectorAll(`button[value]:enabled`)].map(e=>{let[r,s]=i(e),c=(r-a)*t+(s-o)*n;return{node:e,along:c,cost:c+(Math.abs((r-a)*n)+Math.abs((s-o)*t))*2}}).filter(e=>e.along>4).sort((e,t)=>e.cost-t.cost)[0];if(!s){let n=d;if(u!==`models`||!t)return;d+=t,he();let i=[...r.querySelectorAll(`button[value]`)],a=d===n?i.find(t=>t.value===e.value):i[t>0?0:i.length-1];return a?(a.focus(),R(a.value)):void 0}s.node.focus(),R(s.node.value)}n.addEventListener(`keydown`,e=>{let t=e.target;if(A.open){let n={ArrowLeft:-1,ArrowRight:1}[e.key];if(e.key===`Escape`)L();else if(n&&!t.matches(`input`)&&!A.classList.contains(`single`))te(n);else return;return e.preventDefault()}if(e.key===`Escape`){e.preventDefault(),s.value&&u===`models`?me(`models`):!f&&(s.value||u)?me(null):U();return}let[n=0,i=0]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]??[];if(n||i){if(t.role===`tab`&&n){let e=(fd.indexOf(l)+n+fd.length)%fd.length;de(fd[e]),x[e].focus()}else if(r.contains(t)&&t.matches(`button[value]:not([value=""])`))ge(t,n,i);else return;e.preventDefault()}});function _e(e=l,t){n.open||(t&&e!==`models`&&(c[e]=t),n.firstChild||n.append(j),j.classList.toggle(`choosing`,f!==null),w.textContent=f?`Cancel`:`Bedroom`,e===`models`?de(`engineering`,`models`):de(e),n.showModal(),(f?r.querySelector(`[aria-current="true"]`)??T:x[fd.indexOf(l)]).focus())}function U(){f=null,A.close(),n.close(),r.replaceChildren(),b.clear(),e.onClose()}return{open:_e,choose:function(e){n.open||(f=e,_e(e===`model`?`models`:e===`hardware`||e===`dataset`?`engineering`:`research`))},isOpen:()=>n.open}}function md(e,t){let n=e.owned.filter(e=>g[e]).flatMap(n=>dr(e,n).filter(e=>e.key===t).map(e=>({id:n,pay:e.payout}))).sort((e,t)=>t.pay-e.pay)[0];return n?`${F(n.id).label} pays ${q(n.pay)}`:``}function hd(e,t){let n=B(e),r=re(e),i=z(e).sort((t,n)=>e.results[n].score-e.results[t].score),a=aa(e),o=G(`button`,{type:`button`,className:`primary`,onclick:()=>t.onArchive(a)}),s=i.map(t=>{let{model:r,name:i,score:o}=e.results[t],s=md(e,t);return G(`button`,{type:`button`,value:t,onclick:()=>function(e){a=a.includes(e)?a.filter(t=>t!==e):[...a,e].slice(-n),c()}(t)},G(`span`,{className:`disk`},...ml(e,t),...hl(i,o)),G(`span`,{},[H(t),r].filter(Boolean).join(` `)),...s?[G(`span`,{className:`buyer`},s)]:[])});function c(){for(let e of s)e.ariaPressed=String(a.includes(e.value));o.disabled=a.length!==n,o.textContent=n===1?a.length?`Archive ${e.results[a[0]].name}`:`Archive`:`Archive ${a.length} of ${n}`}c();let l=it(e).find(e=>e.modelSlots),u=l?st(e,l.id):null;return{title:n===1?`Choose a model to archive`:`Choose ${n} models to archive`,body:[G(`p`,{},`Your lab can keep ${r} models in use. An archived one still counts for your Index, rank and research, but you can’t sell or improve it. Train its cards again to bring it back.`),G(`div`,{className:`archive`},...s),G(`footer`,{},...s.some(e=>e.querySelector(`.buyer`))?[G(`button`,{type:`button`,onclick:t.onNetwork},`Deliver one first`)]:[],...l?[G(`button`,{type:`button`,disabled:u!==null,title:u??`Keep ${l.modelSlots} more models in use`,onclick:()=>t.onBuy(l.id)},`Buy ${l.label} · ${q(ot(e,l))}`)]:[],o)]}}var gd=`http://www.w3.org/2000/svg`,_d=3e3,ef=126,tf=666,nf=455,rf={x:19,y:96,width:432,height:600},af={y:103,height:548},of={right:409,top:100,bottom:682,gap:12},sf=10,cf=Math.max(...Object.values(_).map(e=>e.ceiling)),lf=[{score:500,title:`Reliable specialist`,note:`Rates reviews and translates text.`,art:`reliable-specialist`},{score:1e3,title:`Broad language skills`,note:`Handles unfamiliar tasks from plain instructions.`},{score:1500,title:`Passing the Turing test`,note:`Indistinguishable from a person in conversation.`},{score:2e3},{score:2500},{score:3e3,title:`Singularity`}],uf=[[.337,.95],[.239,.918],[.184,.892],[.2,.871],[.264,.856],[.337,.84],[.379,.822],[.369,.813],[.322,.804],[.264,.793],[.2,.777],[.164,.755],[.157,.741],[.171,.73],[.229,.717],[.312,.702],[.391,.689],[.438,.676],[.439,.662],[.391,.65],[.322,.64],[.254,.628],[.195,.613],[.181,.599],[.195,.59],[.264,.579],[.352,.568],[.439,.557],[.508,.541],[.523,.531],[.508,.522],[.459,.513],[.322,.492],[.281,.483],[.293,.476],[.361,.464],[.439,.452],[.518,.438],[.574,.424],[.586,.415],[.566,.407],[.498,.395],[.42,.383],[.366,.37],[.352,.359],[.376,.352],[.439,.339],[.508,.325],[.562,.309],[.568,.301],[.547,.292],[.42,.268],[.407,.262],[.439,.253],[.498,.243],[.547,.232],[.55,.227],[.518,.218],[.469,.207],[.444,.197],[.449,.191],[.479,.184],[.493,.177],[.483,.171],[.503,.156],[.516,.14],[.508,.127],[.502,.104],[.5,.078],[.499,.05]],df=150,ff=800,pf=`cubic-bezier(0.3333, 0.6667, 0.6667, 1)`,mf=e=>e.toLocaleString(`en-US`),hf=e=>`./art/singularity/${e}.webp`,gf=e=>tf-Math.min(_d,Math.max(0,e))/_d*540;function _f(e){let t=(gf(e)-rf.y)/rf.height,n=uf.findIndex(e=>e[1]<=t),[r,i]=uf.at(n),[a,o]=uf[Math.max(0,n-1)];return rf.x+rf.width*(o===i?r:a+(r-a)*(o-t)/(o-i))}function Z(e,t={},...n){let r=document.createElementNS(gd,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,String(n));return r.append(...n),r}var ep=`<ellipse cx="9" cy="55" rx="8" ry="3" fill="#6a341980"/><path d="M9 55V7" stroke="#432717" stroke-width="4.6" stroke-linecap="round"/><path d="M9 54V8" stroke="#eeba56" stroke-width="1.7"/><path d="M10 6q12 0 15 3t15 3l-5 7 4 7q-9 3-16-1T10 23Z" fill="#ffb712" stroke="#602d10" stroke-width="2.3" stroke-linejoin="round"/><path d="M11 8Q18 7 25 12L23 24Q17 21 11 22Z" fill="#f88516"/><path d="M19 11q0 5 5 6-5 0-5 5-1-5-5-6 4 0 5-5" fill="#fffae8"/><circle cx="9" cy="5" r="3" fill="#f7b637" stroke="#562e13" stroke-width="2"/>`,tp=`<path d="M6 12V8a6 6 0 1 1 12 0v4" fill="none"/><rect x="3" y="11" width="18" height="13" rx="3" fill="#efd5a8"/><circle cx="12" cy="16.5" r="1.1" fill="#754c27"/><path d="M12 17v4"/>`,np=[[4,12,9],[96,2,7],[176,8,10],[206,30,6],[128,40,6]].map(([e,t,n])=>`<path d="M${e} ${t-n}q1 ${n-1} ${n} ${n}-${n-1} 1-${n} ${n}-1-${n-1}-${n}-${n} ${n-1}-1 ${n}-${n}Z"/>`).join(``);function rp(e,t,n){let r=Z(`svg`,{viewBox:t,class:e,"aria-hidden":`true`});return r.innerHTML=n,r}function ip(e,t,n,r){let i=({ideal:e,height:t,width:n})=>{let i=r.x+36>of.right-n,a=[];for(let n=of.top+t/2;n<=of.bottom-t/2;n++)(!i||n+t/2<r.y-58||n-t/2>r.y+7)&&a.push({y:n,cost:Math.abs(n-e)});return a.sort((e,t)=>e.cost-t.cost)},a=i(e);if(!t)return[a[0].y,0];let o=i(t),s=(e.height+t.height)/2+of.gap,c={cost:1/0,mine:a[0].y,rival:o[0].y};for(let e of a){if(e.cost>=c.cost)break;let t=o.find(({y:t})=>(n?t-e.y:e.y-t)>=s);t&&e.cost+t.cost<c.cost&&(c={cost:e.cost+t.cost,mine:e.y,rival:t.y})}return[c.mine,c.rival]}function ap(e,t,n,r){let i=I(e),a=R(e),o=a?.score??0,s=se(e),c=s.find(e=>e.lab!==`You`),l=es()?o:Math.min(e.indexSeen,o),u=l<o,d=lf.filter(e=>e.score<=o),f=e=>e.score>l&&e.score<=o,p=e=>df+ff*(1-Math.sqrt(1-(e-l)/(o-l))),m=(e,t)=>{u&&e.animate(t,{delay:df,duration:ff,easing:pf,fill:`backwards`})},h=gf(o),g=c?gf(c.score):0,_=e=>Z(`line`,{"stroke-linecap":`round`,...e}),v=Array.from({length:31},(e,t)=>{let n=gf(t*100);return t%5?_({x1:462,x2:468,y1:n,y2:n,stroke:`#825f37`,"stroke-width":1.6}):_({x1:437,x2:472,y1:n,y2:n,stroke:`#63391d`,"stroke-width":2.5})}),y=Object.values(e.results).filter(e=>e!==a).map(e=>Z(`circle`,{cx:nf,cy:gf(e.score),r:3.2,fill:`#fff6dc`,stroke:`#8a5618`,"stroke-width":1.5})),S=Z(`rect`,{x:449,y:h,width:12,height:664-Math.min(h,664),rx:6,fill:`url(#singularity-fill)`,class:`mercury`});m(S,[{transform:`scaleY(${(tf-gf(l))/(tf-h)})`},{transform:`none`}]);let C=Z(`g`,{class:`cursor`},Z(`circle`,{cx:nf,cy:h,r:8,fill:`#ffca3c`,stroke:`#6b3b0f`,"stroke-width":2.8}),Z(`circle`,{cx:453,cy:h-2,r:3,fill:`#fff1ac`}));m(C,[{transform:`translateY(${gf(l)-h}px)`},{transform:`none`}]);let w=rp(`flag`,`0 0 43 60`,ep),T=e=>`translate(calc(${_f(e)-9} * var(--u)), calc(${gf(e)-55} * var(--u)))`;w.style.transform=T(o),m(w,[l,...uf.map(e=>(tf-rf.y-e[1]*rf.height)/540*_d).filter(e=>e>l&&e<o),o].map(e=>({transform:T(e),offset:u?(e-l)/(o-l):1})));let E=(a?.name.length??0)>=sf,D=!c||o>=c.score,[O,k]=ip({ideal:h-28,height:60,width:E?258:220},c?{ideal:g,height:48,width:192}:null,D,{x:_f(o),y:h}),A=(e,t,n,r,i=!1)=>[...[6,2.3].map((a,o)=>Z(`path`,{d:`M${of.right} ${e}L437 ${t}H${r}`,fill:`none`,stroke:n[o],"stroke-width":a,"stroke-linecap":`round`,"stroke-linejoin":`round`,...i&&o?{"stroke-dasharray":`4 4`}:{}}))],j=Z(`g`,{class:`leaders`},...c?[...A(k,g,[`#fff4dd`,`#613b25`],440,!0),Z(`circle`,{cx:440,cy:g,r:5.3,fill:`#eee7d9`,stroke:`#573d28`,"stroke-width":2})]:[],...A(O,h,[`#fff2cf`,`#905514`],454)),M=Z(`svg`,{viewBox:`0 0 1075 808`,class:`scale-svg`,"aria-hidden":`true`},Z(`defs`,{},Z(`linearGradient`,{id:`singularity-fill`},Z(`stop`,{"stop-color":`#ffbb27`}),Z(`stop`,{offset:`60%`,"stop-color":`#ffe277`}),Z(`stop`,{offset:1,"stop-color":`#d78612`}))),...v,Z(`rect`,{x:447,y:ef,width:16,height:540,rx:8,fill:`#f2dec0`,stroke:`#512e17`,"stroke-width":2.5}),...o?[S]:[],...y,...d.filter(f).map(e=>{let t=Z(`circle`,{cx:nf,cy:gf(e.score),r:17,class:`glow`});return t.style.setProperty(`--at`,`${p(e.score)}ms`),t}),j,C,Z(`circle`,{cx:nf,cy:ef,r:19,fill:`#fff5d5`,stroke:`#62360f`,"stroke-width":2.3}),Z(`path`,{d:`M${nf} 111q2 13 15 15-13 2-15 15-2-13-15-15 13-2 15-15Z`,fill:`#ffbf34`,stroke:`#7f4914`,"stroke-width":2,"stroke-linejoin":`round`})),N=(e,t,n,r,i,a,o=[])=>{let s=G(`div`,{className:`marker ${e}`,ariaLabel:`${n}: ${i}, Singularity Index ${a}`,role:`img`},...o,G(`div`,{className:`meta`},G(`small`,{},r),G(`strong`,{title:i},i)),G(`b`,{},mf(a)));return s.style.setProperty(`--y`,String(t)),s},P=[...c?[N(`rival`,k,`Top rival`,`Top rival`,c.lab,c.score)]:[],a?N(E?`mine long`:`mine`,O,`Your best model`,`Your best`,a.name,o,[pl(a.model)]):N(`mine`,O,`Your lab`,e.lab,`No model yet`,0)];if(u)for(let e of[j,...P])e.animate([{opacity:0,visibility:`hidden`},{opacity:1,visibility:`visible`}],{delay:950,duration:180,easing:`ease-out`,fill:`backwards`});let ee=e=>{let t=lf.findLast(t=>t.score<=e);return t?[gf(t.score)-100,gf(t.score)-35]:[af.y+af.height*.86,af.y+af.height]},F=e=>{let t=G(`img`,{className:`mist ${e}`,src:hf(`mist`),alt:``,draggable:!1});for(let[e,n]of Object.entries({solid:ee(o)[0],clear:ee(o)[1],was:ee(l)[0],"was-clear":ee(l)[1]}))t.style.setProperty(`--${e}`,`${(n-af.y)/af.height*100}%`);return t},te=d.filter(f).slice(0,1).map(e=>{let t=F(`lifting`);return t.style.setProperty(`--at`,`${p(e.score)}ms`),t}),L=[{score:0},...lf].map(e=>{let t=e.score<=o,n=e.score>0&&f(e),r=[rp(`lock`,`2 0 20 25`,tp),G(`i`,{className:`trail`})],i=G(`li`,{className:[`rung`,t?`known`:`locked`,n?`revealing`:``].join(` `).trim()},G(`span`,{className:`rung-score`},mf(e.score)),...t?[...n?r:[],...e.title?[G(`div`,{className:`discovery`},G(`strong`,{},e.title),...e.note?[G(`p`,{},e.note)]:[])]:[],...e.art?[G(`img`,{className:`scene`,src:hf(e.art),alt:``,draggable:!1})]:[],...n?[rp(`sparkles`,`-10 -12 230 64`,np)]:[]]:[...r,G(`span`,{className:`unknown`},`Not discovered yet`)]);return i.style.setProperty(`--y`,String(gf(e.score))),n&&i.style.setProperty(`--at`,`${p(e.score)}ms`),i}),ne=(e,t)=>G(`div`,{className:`next-step`},...e?[G(`strong`,{},e)]:[],G(`span`,{},t)),z=e.prizeWins.filter(e=>e.winner===`You`).length,re=d.findLast(e=>e.title),[B]=lf.slice(d.length);return{panel:G(`div`,{className:`singularity`},G(`div`,{className:`poster`},G(`header`,{},Z(`svg`,{viewBox:`0 0 28 28`,class:`crest-star`,"aria-hidden":`true`},Z(`path`,{d:`M13 1Q15 12 25 14Q15 16 13 27Q11 16 1 14Q11 12 13 1Z`,fill:`#edac3c`,stroke:`#71411a`,"stroke-width":1.6,"stroke-linejoin":`round`}),Z(`path`,{d:`M13 8Q14 13 18 14Q14 15 13 20Q12 15 8 14Q12 13 13 8Z`,fill:`#fff5c9`}),Z(`path`,{d:`M23 1L24 5L28 6L24 7L23 11L22 7L18 6L22 5Z`,fill:`#ab661b`})),G(`h2`,{id:`dialog-title`},`Singularity Index`),G(`button`,{type:`button`,className:`turnover`,onclick:n},K(`standings`),`Lab standings ›`)),G(`footer`,{},function(){if(i)return ne(a?`You finished at ${mf(o)}`:`You never finished a model`,[...a?[`Rank ${il(s)}`]:[],`${z} of ${b.length} prizes won`].join(` · `));if(o>=cf)return ne(null,`Your model has reached the highest dataset ceiling.`);if(re){let e=ne(`${re.title} unlocked`,`You reached ${mf(re.score)} Index.`);return f(re)&&(e.classList.add(`unlocking`),e.style.setProperty(`--at`,`${p(re.score)}ms`)),e}let e=B.score-o;return ne(`First milestone at ${mf(B.score)}`,`${mf(e)} point${e===1?``:`s`} to go${a?``:` · Train a model to start climbing`}`)}(),...function(){if(i)return[];let t=(e,t,n,r)=>[G(`button`,{type:`button`,className:`prize-chip`,onclick:r},e,G(`span`,{},`${t} · `,G(`em`,{},q(n))))],a=b[e.prizeWins.length];if(a)return t(G(`img`,{src:`./art/standings/trophy.webp`,alt:``,draggable:!1}),`Next prize at ${a.score}`,a.cash,n);let o=x.find(t=>!(t.id in e.goals));if(!o)return[];let[s,c]=ai(e,o);return t(K(`flag`),`${o.label} · ${s} of ${c}`,o.cash,r)}())),G(`div`,{className:`chart`},G(`img`,{className:`mountain`,src:hf(`mountain`),alt:``,draggable:!1}),F(`ahead`),...te,M,...P,w,G(`ol`,{className:`milestones`},...L)),G(`button`,{type:`button`,className:`close`,ariaLabel:`Close`,onclick:t},`×`))}}var op=[...new Set(v.map(e=>e.lab))],sp={You:`you`,"Googol Labs":`googol`,OpenMind:`openmind`},cp=110,lp=e=>G(`img`,{src:`./art/${e}.webp`,alt:``,draggable:!1}),up=e=>G(`h2`,{id:`dialog-title`},e),dp=e=>`${e} point${e===1?``:`s`}`;function fp(e,t,n=!1){let r=I(e),i=se(e),a=R(e),o=t=>t===`You`?e.lab:t,s=G(`div`,{className:`slip`,id:`standings-slip`,role:`tooltip`,hidden:!0,onmousedown:e=>e.preventDefault()}),c=null,l=!1;function u(){return c?(c.removeAttribute(`aria-describedby`),c=null,l=!1,s.hidden=!0,!0):!1}function d(e,t,n,r){u(),c=e,e.setAttribute(`aria-describedby`,s.id),s.replaceChildren(G(`h3`,{},n),...r),s.className=`slip ${t}`,s.hidden=!1;let i=D.getBoundingClientRect(),a=(i.left+i.right-D.offsetWidth)/2,o=(i.top+i.bottom-D.offsetHeight)/2,l=(e,t,n,r)=>Math.max(8-n,Math.min(e,r-8-n-t)),d=E.offsetLeft+e.offsetLeft+e.offsetWidth/2,f=E.offsetTop+e.offsetTop,p=l(d-s.offsetWidth/2,s.offsetWidth,a,innerWidth),m=l(t===`below`?f+e.offsetHeight+8:f-s.offsetHeight-8,s.offsetHeight,o,innerHeight);s.style.left=`${p}px`,s.style.top=`${m}px`,s.style.setProperty(`--point`,`${d-p}px`)}function f(e,t,n,r){let i=()=>d(e,t,n,r);return e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&!l&&i()}),e.addEventListener(`pointerleave`,()=>{l||u()}),e.addEventListener(`focus`,()=>{e.matches(`:focus-visible`)&&i()}),e.addEventListener(`blur`,()=>{document.hasFocus()&&u()}),e.addEventListener(`click`,()=>{if(l&&c===e)return void u();e.focus(),i(),l=!0,s.classList.add(`pinned`)}),e}function p(t){let n=ie(e).filter(e=>e.lab===t),i=n.at(-1);return i?[eu([[`Latest release`,J(O(i.date))],[`Singularity Index`,String(i.score)]]),...n.length>1?[G(`h4`,{},`Score history`),eu(n.map(e=>[J(O(e.date)),String(e.score)]))]:[]]:[G(`p`,{},r?`No model came out in this run.`:`No model is out yet.`)]}function m(){if(!a)return[G(`p`,{},r?`This lab never finished a model.`:`Your Singularity Index comes from your best model. Train one to enter the standings.`)];let t=[...e.prizeWins.flatMap(({winner:e,day:t},n)=>e===`You`?[[`Prize at ${b[n].score}`,J(t),t]]:[]),...x.flatMap(({id:t,label:n})=>t in e.goals?[[n,J(e.goals[t]),e.goals[t]]]:[])].sort((e,t)=>e[2]-t[2]);return[eu([[`Best model`,a.name],[`Type`,a.model],[`Singularity Index`,String(a.score)]]),...t.length?[G(`h4`,{},`Achievements`),eu(t.map(([e,t])=>[e,t]))]:[]]}function h(e,t,n=0){let r=e===`You`,i=o(e),a=G(`button`,{type:`button`,className:`lab`,ariaLabel:`${i}${r?`, your lab`:``}, ${t===void 0?`no model yet`:`rank ${n}, Singularity Index ${t}`}`},lp(`standings/${sp[e]}`),...n?[G(`i`,{className:`rank place-${n}`},String(n))]:[],...r?[G(`i`,{className:`flag`},`You`),K(`star`)]:[],G(`span`,{className:i.length>14?`name long`:`name`},i),t===void 0?G(`small`,{},r?`No model yet`:`No release yet`):G(`strong`,{},String(t)));return G(`li`,{className:[r&&`mine`,t===void 0&&`unranked`].filter(Boolean).join(` `)},f(a,`below`,i,r?m():p(e)))}function g(t,n){let i=e.prizeWins[n],a=i?.winner===`You`,s=i?a?`claimed`:`rival`:n===e.prizeWins.length&&!r?`next`:`later`,c=i?o(i.winner)+(a?` (you)`:``):r?`Nobody`:`Still open`,l=i?[G(`i`,{},K(a?`check`:`cross`))]:s===`next`?[K(`star`)]:[];return G(`li`,{},f(G(`button`,{type:`button`,className:`medal ${s}`,ariaLabel:`Prize at ${t.score}. ${i?`Claimed by ${c}`:c}`},String(t.score),...l),`above`,`Index prize`,[eu([[`Required Index`,String(t.score)],[`Reward`,q(t.cash)],[`Winning lab`,c],...i?[[`Date achieved`,J(i.day)]]:[]]),...i||r?[]:[G(`p`,{},`The first lab to reach this Index wins it.`)]]))}function _(){let t=r?void 0:b[e.prizeWins.length];if(t)return[G(`strong`,{},`Next prize`),G(`strong`,{},`${t.score} Index · `,G(`em`,{},q(t.cash))),G(`span`,{},`${dp(t.score-(a?.score??0))} to go`)];let n=b.filter((t,n)=>e.prizeWins[n]?.winner===`You`);return[G(`strong`,{},e.prizeWins.length===b.length?`All prizes claimed`:`The race is over`),G(`strong`,{},`You won ${n.length} of ${b.length}`),...n.length?[G(`span`,{},G(`em`,{},q(n.reduce((e,t)=>e+t.cash,0))),` in prize money`)]:[]]}function v(){if(r)return[`The run ended`,J(e.day)];let t=ae(e);return[`Next rival release`,t?`${t.lab} · ${J(O(t.date))}`:`None planned`]}function y(){let e=[op[0],`You`,...op.slice(1)].filter(e=>!i.some(t=>t.lab===e)),[t,n]=v();return[G(`header`,{},lp(`standings/trophy`),up(`Lab standings`),G(`button`,{type:`button`,className:`turnover`,onclick:()=>void T(C)},K(`flag`),`My goals ›`)),G(`ol`,{className:`labs`},...i.map(({lab:e,score:t},n)=>h(e,t,n+1)),...e.map(e=>h(e))),G(`h3`,{},`Index prizes`),G(`ol`,{className:`medals`},...b.map(g)),G(`footer`,{},G(`div`,{className:`prize`},lp(`standings/trophy`),G(`p`,{},..._())),G(`p`,{className:`reminder`},K(`calendar`),G(`span`,{},G(`strong`,{},t),G(`strong`,{},n))))]}function S(t){let[n,i]=ai(e,t),a=e.goals[t.id],o=t.models===`every type`?`${n} of ${i} model types`:`Best distilled Index ${n} of ${i}`,s=G(`i`);return s.style.transform=`scaleX(${Math.min(1,n/i)})`,G(`li`,{className:a===void 0?`goal-row`:`goal-row met`},G(`div`,{className:`emblem`},...(t.models===`every type`?[`translation`,`sentiment`,`text`]:[`text`]).map(e=>lp(`collection/disk-${e}`)),...a===void 0?[]:[G(`i`,{},K(`check`))]),G(`div`,{},G(`h3`,{},t.label),G(`p`,{},t.task),G(`span`,{className:`bar`},s),G(`small`,{},o)),G(`div`,{className:`award`},G(`small`,{},`Reward`),G(`strong`,{},q(t.cash)),G(`span`,{},a===void 0?r?`Not completed`:n?`In progress`:`Not started`:`Completed`),...a===void 0?[]:[G(`span`,{},J(a))]))}let C=()=>[G(`header`,{},K(`flag`),up(`My goals`),G(`button`,{type:`button`,className:`turnover`,onclick:()=>void T(y)},`‹ Back to standings`)),G(`ul`,{className:`goals`},...x.map(S)),G(`p`,{className:`aside`},`These are yours alone. Rivals cannot claim them.`)],w=!1;async function T(e){if(w)return;w=!0,u();let t={transform:`none`,opacity:1},n=e=>({transform:`perspective(1600px) rotateY(${e}deg)`,opacity:0}),r=es();r||await E.animate([t,n(38)],{duration:cp,easing:`ease-in`,fill:`forwards`}).finished,E.replaceChildren(...e()),E.querySelector(`.turnover`).focus();for(let e of E.getAnimations())e.cancel();r||await E.animate([n(-38),t],{duration:cp,easing:`ease-out`}).finished,w=!1}let E=G(`div`,{className:`poster`},...n?C():y()),D=G(`div`,{className:`standings`},E,G(`button`,{type:`button`,className:`close`,ariaLabel:`Close`,onclick:t},`×`),s);return{panel:D,dismiss:u}}function pp(e,t){let n=e.naming,r=e.results[n],i=ne(e,n),a=G(`div`,{className:`disk`,ariaHidden:`true`}),o=G(`input`,{value:r.name,maxLength:40,id:`model-name`,autocomplete:`off`,oninput:c}),s=[];function c(){for(let e of s)e.remove();s=hl(o.value.trim()||r.name,r.score),o.className=s[0].className,a.append(...s)}a.append(...ml(e,n)),i||a.querySelector(`.best`)?.remove(),c();let l=G(`form`,{className:`trained`,onsubmit:e=>{e.preventDefault(),d()}},a,...i?[K(`star`),K(`star`),K(`star`)]:[],G(`div`,{className:`outcome`},G(`p`,{className:`type`},r.model),G(`p`,{className:`index`},`Singularity Index `,G(`strong`,{},String(r.score))),...i?[G(`p`,{className:`record`},G(`i`),`New personal best`)]:[],...fe(n)?[G(`p`,{className:`gain`},`Clients pay ${gc} more`)]:[],G(`label`,{htmlFor:`model-name`},`Name your model`),G(`div`,{className:`field`},K(`pencil`),o),G(`button`,{className:`primary`},K(`disk`),`Save to Models`))),u=null;async function d(){if(u)return;let e=W(`#dock [data-open="models"]`);if(!es()){let t=l.closest(`dialog`);o.readOnly=!0;for(let e of t.getAnimations({subtree:!0}))e.finish();t.classList.add(`stowing`),u=_l(a,e),await u.finished,t.classList.remove(`stowing`),e.animate([{transform:`none`},{transform:`translateY(9%) scale(1.13, 0.88)`},{transform:`translateY(-11%) scale(0.95, 1.07)`},{transform:`none`}],{duration:320,easing:`ease-out`,pseudoElement:`::before`})}t(o.value)}return{form:l,input:o,escape:()=>u?u.finish():void d()}}function mp(e){let{host:t}=e,n=W(`#dialog`),r=null;function i(e,t,n=o){let r=G(`header`,{},G(`h2`,{id:`dialog-title`},e));n===o&&r.append(G(`button`,{type:`button`,className:`close`,ariaLabel:`Close`,onclick:o},`×`)),a([r,...t],n)}function a(t,i){r=i,n.classList.remove(`leaving`),n.replaceChildren(...t),n.open?n.querySelector(`button, input`)?.focus():(n.showModal(),e.onOpen())}function o(){n.classList.remove(`leaving`),n.close(),e.onClose()}async function s(){n.classList.contains(`leaving`)||(n.classList.add(`leaving`),await Promise.allSettled(n.getAnimations().map(e=>e.finished)),n.classList.contains(`leaving`)&&o())}n.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),r?.())});function c(e){let{panel:n,dismiss:r}=fp(t.state(),s,e);a([n],()=>{r()||s()})}let l=()=>c(!1),u=()=>c(!0);return{open:i,close:o,isOpen:()=>n.open,openDatasets:function(n=t.state().lab,r=o){let a=d.map(t=>{let r=F(t);return G(`button`,{type:`button`,className:`card engineering`,onclick:()=>{o(),e.onStartNewGame(t,n)}},cl(`engineering`),...X(r),G(`strong`,{},r.label),G(`span`,{},r.info),...sl(t),G(`em`,{},_[t].model))});i(`Choose a free dataset`,[G(`p`,{},`It decides what your first model can do. You can find the others later.`),G(`div`,{className:`cards starters`},...a),...r===o?[]:[G(`footer`,{},G(`button`,{type:`button`,onclick:r},`Back`))]],r),a[0].focus()},openArchive:function(){let{title:r,body:a}=hd(t.state(),{onArchive(e){o(),t.act({type:`archive`,keys:e}).ok&&t.sfx.place(!0)},onBuy(e){o(),t.act({type:`buy`,cardId:e}).ok&&t.sfx.cash()},onNetwork(){o(),e.onOpenNetwork()}});i(r,a,null),n.querySelector(`.archive button`).focus()},openSingularity:function(){let{panel:e}=ap(t.state(),s,l,u);a([e],()=>void s()),t.act({type:`viewIndex`})},openStandings:l,openReview:function(n){let r=t.state(),a=R(r);i(`Final review, ${r.phase===`bankrupt`?J(r.day):nl}`,[eu([[`Best model`,a?`${a.name}, Singularity Index ${a.score}`:`None`],[`Lab rank`,il(se(r))??`Unranked`],[`Prizes won`,`${r.prizeWins.filter(e=>e.winner===`You`).length} of ${b.length}`],[`Goals met`,`${Object.keys(r.goals).length} of ${x.length}`],[`Recipes worked out`,String(r.learned.length)],[`Total earnings`,q(r.earned)],[`Cash`,q(r.cash)]]),G(`footer`,{},G(`button`,{type:`button`,onclick:e.onOpenCollection},`View collection`),G(`button`,{type:`button`,onclick:l},`View standings`),G(`button`,{type:`button`,onclick:()=>{o(),n()}},`Back to the room`))])},openUnreadable:function(e){i(`Your saved run could not be read`,[G(`p`,{},`It may be damaged or from another version. Starting fresh keeps a copy of it in this browser.`),G(`footer`,{},G(`button`,{type:`button`,className:`primary`,onclick:e},`Start fresh`))])},openNaming:function(){let{form:e,input:n,escape:r}=pp(t.state(),e=>{o(),t.act({type:`nameModel`,name:e})});i(`Training complete!`,[e],r),n.select()}}}var hp=({name:e,model:t,score:n})=>`**${e}**, ${e.startsWith(t)?``:`a ${t} `}with a Singularity Index of **${n}**.`,gp=(e,t)=>`${e} ${t}${e===1?``:`s`}`,_p={"consumer-gpu":`A bedroom PC.`,"dual-gpu":`A Dual GPU Workstation.`,"home-server":`A Home GPU Server.`,"cloud-gpu":`A cloud GPU.`,"cloud-tpu":`A cloud TPU.`,"tpu-pod":`A TPU Pod.`},em=e=>R(e);function tm(e){let t=e.phase===`bankrupt`,n=em(e),r=t?`broke`:se(e)[0].lab===`You`?`leader`:`lab`,i=D(e.day),a=(i.getUTCFullYear()-2017)*12+i.getUTCMonth()-5,o=e.owned.map(F).filter(e=>e.role===`hardware`).reduce((e,t)=>(t.scorePercent??100)>(e.scorePercent??100)?t:e,F(`consumer-gpu`)).id,s=Object.keys(e.results).sort((t,r)=>e.results[r].score-e.results[t].score||Number(e.results[r]===n)-Number(e.results[t]===n)),c={leader:`The big labs are reading yours now.`,lab:`Somewhere, someone is reading yours.`,broke:`The paper is still on your desk.`}[r];return{mood:r,captions:[`${i.toLocaleDateString(`en-US`,{timeZone:`UTC`,month:`long`,year:`numeric`})}.`,[`${t?`Nothing`:q(e.cash)} in the bank.`,`${_p[o]} ${t?`Still an idea.`:`It worked.`}`],c],pages:t?[am(e,a),function(e){return{title:`Not the`,underlined:`end`,lines:[`The paper hasn’t changed, and now you know what a month really costs.`,Object.keys(e.contractBest).length===0?`**Find a client.** A finished model earns nothing by itself. Make a call, and someone will want to buy it.`:`**Sell again.** Call a past client from Network when you have a better model, and they pay once more.`],last:`Shall we try again?`}}(e)]:[nm(e,a),im(e)],models:s}}function nm(e,t){let n=Object.keys(e.results).length,r=se(e),i=r.findIndex(e=>e.lab===`You`);return{title:`What you`,underlined:`built`,lines:[`In June 2017 you had a printed paper and one small Transformer. Now, ${gp(t,`month`)} later, ${e.lab} has **${n===1?`a model of its own`:`${n} models of its own`}**.`,`${n===1?`It is`:`The best is`} ${hp(em(e))}`,rm(e)],last:i===0?`No lab in the world has a better one.`:i===1?`Only ${r[0].lab} has gone further.`:`The big labs are still ahead. None of them works from a bedroom.`}}function rm(e){let t=w.flatMap(t=>{let n=t.cardId!==null&&e.learned.includes(t.cardId)?dt(e,t):null;return n===null?[]:[{label:F(t.cardId).label,lead:O(t.published)-n}]}).sort((e,t)=>t.lead-e.lead);if(t.length>0){let e=t.length-1;return`You had a **${t[0].label}** ${Y(t[0].lead)} before its paper came out${e?`, and you beat ${e===1?`another paper`:`${e} other papers`} too`:``}.`}return e.learned.length>0?`You worked out **${gp(e.learned.length,`design`)}** by yourself, one combination at a time.`:`You never invented a design of your own. Next time, two of your cards might fit together.`}function im(e){let t=Object.keys(e.contractBest).length,r=e.prizeWins.filter(e=>e.winner===`You`).length,i=Object.keys(e.goals).length;return{title:`What it`,underlined:`took`,lines:[`You started with ${q(n)}. Since then the lab has earned **${q(e.earned)}**.`,t===0?`No client ever bought a model.`:`**${gp(t,`client`)}** paid for your work.`,r===0?`Every prize went to a bigger lab.`:`You won **${r===b.length?`all ${r}`:`${r} of ${b.length}`} prizes**${i?` and met ${gp(i,`goal`)} of your own`:``}.`],last:`And the rent was always paid.`}}function am(e,t){let n=sn(e);return{title:`Out of`,underlined:`money`,lines:[`The ${J(e.day)} bill took you below zero, so **${e.lab}** has closed after ${gp(t,`month`)}.`,`It leaves behind ${hp(em(e))}`,...n>2500?[`Better hardware had raised that bill from ${q(i)} to **${q(n)}**.`]:[]],last:`It happens to good labs too.`}}var om=(e,t,n,r)=>G(`section`,{},G(`div`,{className:`leaf`}),G(`article`,{},G(`h2`,{},`${e} `,G(`span`,{},t)),...n.map(e=>Array.isArray(e)?G(`p`,{},...e):e),G(`p`,{className:`last`},r))),sm=e=>G(`mark`,{},e);function cm(e,t){let n=W(e),r=()=>{},i=1;function a(){i<3&&r(i+1)}function o(){i>1?r(i-1):t()}return n.addEventListener(`keydown`,e=>{let{key:n,target:r}=e;if(n===`Escape`)t();else if(!e.repeat||n!==` `&&n!==`Enter`){if(r instanceof HTMLInputElement)return;if(n===`ArrowRight`)a();else if(n===`ArrowLeft`)i>1&&o();else if(n===` `&&!(r instanceof HTMLButtonElement))a();else return}e.preventDefault()}),{open:function({pictures:e,over:t,pages:s,finale:c,skip:l,seen:u,onFinale:d}){let f=G(`div`,{className:`strip`,ariaLive:`polite`,onclick:e=>{e.detail<2&&a()}},...e,...t,...s),p=G(`button`,{type:`button`,className:`primary`,onclick:a},`Continue`,K(`back`)),m=G(`div`,{className:`controls`},G(`button`,{type:`button`,className:`plain`,onclick:o},K(`back`),`Back`),p,G(`button`,{type:`button`,className:`plain skip`,onclick:()=>r(3)},l));r=r=>{i=r,n.dataset.stage=String(r),e.forEach((e,t)=>{e.ariaHidden=String(t>=r)}),s.forEach((e,t)=>{e.inert=t+1!==r}),m.inert=r===3;for(let e of[...t,c])e.inert=r!==3;h()};let h=()=>{i<3?p.focus():d()};n.replaceChildren(f,G(`footer`,{},m,c)),n.className=u?``:`waiting`,r(u?3:1),n.showModal(),h();let g=()=>{f.isConnected&&(n.className=``)};Promise.allSettled([...f.querySelectorAll(`img`)].map(e=>e.decode())).then(g)},previous:o,close:()=>n.close(),isOpen:()=>n.open}}var lm=(e,t=``)=>G(`img`,{src:`./art/${e}.webp`,alt:``,draggable:!1,className:t}),um=(...e)=>G(`p`,{className:`caption`},...e.map(e=>G(`span`,{},e))),dm=e=>e.split(`**`).map((e,t)=>t%2?sm(e):e),fm=({title:e,underlined:t,lines:n,last:r})=>om(e,t,n.map(dm),r),pm=e=>G(`div`,{className:`bill`},G(`b`,{},`Monthly bill`),G(`span`,{},D(e.day).toLocaleDateString(`en-US`,{timeZone:`UTC`,month:`long`,day:`numeric`,year:`numeric`})),G(`strong`,{},q(sn(e))),G(`em`,{},`Unpaid`));function mm(e,{models:t,captions:n}){let r=e.phase===`bankrupt`,i=e.learned.map(F).filter(e=>e.role===`architecture`).slice(-1),a=t.slice(0,r?1:3).map((t,n)=>{let{name:r,score:i}=e.results[t];return G(`div`,{className:`disk place-${n}`},...ml(e,t),...hl(r,i))});return G(`div`,{className:`picture desktop`,ariaLabel:`${n[0]} The desk, with ${e.results[t[0]].name} on a floppy disk${r?` and an unpaid bill`:``}.`},lm(`desk/desk`,`wood`),lm(`intro/june-2017`,`original`),...i.map(e=>G(`div`,{className:`print`},...X(e))),...a.reverse(),...r?[pm(e)]:[],G(`i`,{className:`light`}),um(n[0]))}function hm({mood:e,captions:t}){let n=W(`#room svg`).cloneNode(!0),r={leader:`stretches happily`,lab:`sips a coffee`,broke:`looks at the dark computer`}[e];return G(`div`,{className:`picture bedroom`,ariaLabel:`${t[1].join(` `)} In the bedroom, the researcher ${r}.`},G(`div`,{className:`room`},lm(`room/bedroom`),n,G(`i`,{className:`light`}),G(`i`,{className:`glow`}),G(`i`,{className:`shadow`}),e===`leader`?lm(`ending/stretch`,`researcher`):G(`i`,{className:`researcher`})),um(...t[1]))}function gm(e,{mood:t,captions:n}){let r=t===`broke`?null:R(e),i=r?r.name.length>26?`longest`:r.name.length>17?`long`:r.name.length>10?`medium`:``:``;return G(`div`,{className:`picture paper-picture`,ariaLabel:`${n[2]} A hand holds a printed paper, “${r?.name??`Attention`} Is All You Need”.`},r?lm(`ending/paper`,`print-out`):lm(`intro/june-2017`,`print-out whole`),...r?[G(`div`,{className:`headline ${i}`},G(`strong`,{},`${r.name} Is`),G(`strong`,{},`All You Need`),G(`span`,{},e.lab))]:[],um(n[2]))}function _m(e){let t=cm(`#ending`,r);function n(e){t.close(),e()}function r(){n(e.onClose)}return{open:function(i=!1){let a=e.host.state(),o=tm(a);W(`#ending`).dataset.mood=o.mood;let s=G(`button`,{type:`button`,className:`primary`,onclick:()=>n(e.onNewGame)},o.mood===`broke`?`Try again`:`New game`),c=[mm(a,o),hm(o),gm(a,o)];for(let e of c)e.role=`img`;t.open({pictures:c,over:[lm(`ending/frame`,`frame`)],pages:o.pages.map(fm),skip:`Skip to the end`,seen:i,finale:G(`div`,{className:`finale`},G(`button`,{type:`button`,className:`plain`,onclick:t.previous},K(`back`),`Back`),G(`div`,{},G(`button`,{type:`button`,className:`light-button`,onclick:()=>e.onReview(r)},`See the numbers`),s),G(`button`,{type:`button`,className:`plain`,onclick:()=>n(e.onOpenStart)},`Main menu`)),onFinale:()=>s.focus()})},isOpen:t.isOpen}}function eh(e){let{host:t}=e,n=W(`#message`),r=W(`#pause`),i=W(`#dock [data-open="engineering"]`),a=W(`#dock [data-open="business"]`),o=W(`.goal`),s=W(`#open-standings`),c=[...document.querySelectorAll(`[data-speed]`)],l={research:W(`#research`),computing:W(`#computing`)};function u(e){switch(lo(e)){case`train`:return{spot:l.computing,text:`Start here`};case`investigate`:return{spot:l.research,text:`While it trains, look here`,at:`investigate`};case`call`:return{spot:l.research,text:mr(e)?`Now find a client`:`Now make a call`,at:`call`};case`sell`:return{spot:a,text:`Sell your model here`};default:return null}}let d=G(`em`,{className:`signpost`});function f(n=t.state()){let r=e.isBlocking()?null:u(n);for(let e of[l.computing,l.research,a])e.classList.toggle(`attention`,e===r?.spot);if(!r)return d.remove();d.textContent=r.text,d.parentElement!==r.spot&&r.spot.append(d)}function p(e,[t,n,r]){let i=l[e].querySelector(`.bar`);l[e].querySelector(`.status`).replaceChildren(t,...n?[` `,G(`span`,{},n)]:[]),i.hidden=r===void 0,i.firstElementChild.style.transform=`scaleX(${Math.min(1,Math.max(0,r??0))})`}let m=(e,t,n,r)=>[e,`${Y(r-t)} left`,(t-n)/(r-n)];function g(n=t.state()){let r=n.paused||e.isBlocking();W(`#pace`).textContent=n.phase===`opening`?`Not started`:I(n)?`Finished`:r?`Paused`:er(n)?`Waiting for you`:`Running`}function _(e){switch(e.type){case`trainingStarted`:return u(t.state())?``:`The GPU has taken over. You are free to do research or make calls at the research desk.`;case`plateau`:return``;case`adapted`:return`${e.model} is ready with a Singularity Index of ${e.score}. ${e.model.startsWith(`Fine-tuned`)?`Clients pay ${gc} more for it.`:B(t.state())?``:`You keep the source model.`}`;case`trained`:return e.restored?`Your ${e.model} is back in use at its best Index.`:e.overfit?`${e.model} memorized its examples and only reached an Index of ${e.score} on new ones.`:`${e.model} reached an Index of ${e.score}.`;case`discovered`:return e.cardId?C(F(e.cardId)):`Nobody new answered.${Object.keys(t.state().contractBest).length?` Your past clients are in Network.`:``}`;case`clientReady`:return`${F(e.cardId).label} is ready for your delivery. The offer stays open in Network.`;case`investigated`:return C(F(e.cardId));case`combined`:return`You worked out ${F(e.cardId).label}. ${v(e.cardId)}`;case`released`:return e.answering===void 0?`${e.lab} released a model with a Singularity Index of ${e.score}.`:`${e.lab} saw your ${e.answering} and answered with ${e.score}.`;case`prizeWon`:return e.winner===`You`?`You are first to reach an Index of ${e.score} and win ${q(e.cash)}.`:`${e.winner} took the prize for reaching an Index of ${e.score}.`;case`goalMet`:return`Goal met: ${x.find(t=>t.id===e.goalId).label}. You win ${q(e.cash)}.`;case`billed`:return`You paid the ${q(e.amount)} monthly bill.`;case`restocked`:return`Something new is on sale in the Toolkit.`;case`ended`:return``}}let v=e=>h.find(t=>t.output===e).explanation;function y(e){if(e.type===`combined`)return{title:`You worked it out`,text:v(e.cardId)};if(e.type===`investigated`)return{title:`You asked`,text:S[e.cardId].question}}function C(e){return e.grant?`You won a ${e.label} worth ${q(e.grant.cash)}.`:`You found ${e.label}. ${e.info}`}let w=e=>lo(e)===`combine`?`Next: try designing a new model architecture at the research desk.`:``,T=0,E=!1;function D(){E=!1;let r=e.isBlocking()?``:w(t.state());r&&n.textContent!==r&&n.replaceChildren(r),n.classList.toggle(`visible`,r!==``)}function k(e){E=!0,n.replaceChildren(e),n.classList.add(`visible`),A()}function A(){if(clearTimeout(T),!E)return D();T=window.setTimeout(()=>{e.isModalOpen()||D()},7e3)}function j(e,n){let r=t.state();if(e.some(e=>e.type===`prizeWon`&&e.winner===`You`||e.type===`goalMet`)||e.some(e=>e.type===`ended`)&&r.phase===`finished`)return t.sfx.prize();if(e.some(e=>e.type===`trained`&&!e.overfit||[`adapted`,`combined`,`clientReady`].includes(e.type)))return t.sfx.chime();if(e.some(e=>e.type===`plateau`))return t.sfx.start(`work`);if(n)return n.grant?t.sfx.cash():t.sfx.chime();e.some(e=>e.type===`billed`||e.type===`trained`&&e.overfit||e.type===`prizeWon`&&e.winner!==`You`||e.type===`ended`&&r.phase===`bankrupt`)&&t.sfx.bill()}function P(n,r=u(t.state())?.at){e.isBlocking()||(n===`research`?e.openResearchDesk(r):e.openBench())}for(let e of[`research`,`computing`]){l[e].addEventListener(`click`,()=>P(e)),l[e].addEventListener(`pointerenter`,()=>t.hover(e)),l[e].addEventListener(`focus`,()=>{l[e].matches(`:focus-visible`)&&t.hover(e)});for(let n of[`pointerleave`,`blur`])l[e].addEventListener(n,()=>t.hover(null))}s.addEventListener(`click`,e.openStandings),o.addEventListener(`click`,e.openSingularity),W(`#open-menu`).addEventListener(`click`,e.openMenu),r.addEventListener(`click`,()=>t.act({type:`togglePause`}));for(let e of c)e.addEventListener(`click`,()=>t.act({type:`setSpeed`,speed:Number(e.dataset.speed)}));return document.addEventListener(`keydown`,n=>{if(n.key===`Escape`&&!n.defaultPrevented&&!n.repeat){if(e.isModalOpen())return;n.preventDefault(),e.isBlocking()?e.closeDesks(!0):e.openMenu();return}if(n.code!==`Space`||n.repeat||n.altKey||n.ctrlKey||n.metaKey||e.isBlocking()||t.state().phase!==`running`)return;let r=document.activeElement;r instanceof HTMLElement&&(r.matches(`input, textarea, select`)||r.isContentEditable)||(n.preventDefault(),t.act({type:`togglePause`}))}),{refresh:function(t){W(`#date`).textContent=J(t.day),W(`#cash`).textContent=q(t.cash);let n=W(`#bill`),d=N(t.day),h=sn(t),_=!I(t)&&t.cash<h;n.textContent=I(t)?`No more bills`:`${q(h)} due in ${Y(d-t.day)}`,n.classList.toggle(`warning`,_),n.title=I(t)?``:`Due ${M(d)}.${_?` You do not have enough cash for it yet.`:``}`;let v=se(t),y=v.find(e=>e.lab===`You`)?.score??0,S=b[t.prizeWins.length],C=S||I(t)?void 0:x.find(e=>!(e.id in t.goals)),[w,T]=C?ai(t,C):[y,S?.score??1],k=S?`Next prize at ${S.score}`:C?`${C.label}: ${w} of ${T}`:`All prizes claimed`;W(`#singularity`).textContent=String(y),W(`#prize`).textContent=k,W(`.goal .bar`).hidden=!S&&!C,W(`.goal .bar > i`).style.transform=`scaleX(${Math.min(1,w/T)})`,o.ariaLabel=`Singularity Index ${y}. ${k}. View Singularity Index`,o.title=S?`First lab to reach ${S.score} wins ${q(S.cash)}. View Singularity Index`:C?`${C.task} wins ${q(C.cash)}. View Singularity Index`:`View Singularity Index`;let A=il(v),j=A?`Rank ${A}`:`Unranked`,P=I(t)?void 0:ae(t),ee=v.find(e=>e.lab!==`You`),F=P?`${M(O(P.date))} · ${P.lab} release`:ee?`Top rival · ${ee.lab} (${ee.score})`:`No rival releases`;W(`#rank`).textContent=j,W(`#rival`).textContent=F,s.ariaLabel=`Standings. ${j}. ${F}`,s.title=P?`${P.lab} plans a release on ${J(O(P.date))}. View standings`:`View standings`;let L=at(t).length>0;i.classList.toggle(`news`,L),i.ariaLabel=L?`Toolkit, something new is on sale`:null,g(t),r.ariaLabel=t.paused?`Resume`:`Pause`,r.title=`${r.ariaLabel} (Space)`,r.querySelector(`use`).setAttribute(`href`,t.paused?`#icon-play`:`#icon-pause`),r.disabled=t.phase!==`running`;for(let e of c)e.ariaPressed=String(Number(e.dataset.speed)===t.speed);let{job:R,task:ne}=t,z=e.picked();p(`computing`,R?te(t)?m(`Setting up`,t.day,R.started,R.setupEnds):m(R.kind===`adapt`?`Improving`:`Training`,t.day,R.setupEnds,R.finishes):z.length?function(e,t){return[gr(e,t).ok?`Project ready`:`Project · ${t.length} card${t.length===1?``:`s`}`]}(t,z):[t.phase===`opening`?`Start your first model`:eo(t)?ia(t)?`Improve a model`:`New models need new cards`:ia(t)?`Train or improve a model`:`Train a model`]);let re=ne&&m(al(ne),t.day,ne.started,ne.finishes),B=I(t)?``:io(t)?`a client would pay for a model`:ao(t).length?`a past client would pay for a better model`:``;a.classList.toggle(`news`,B!==``),a.ariaLabel=B?`Network, ${B}`:null;let ie=t.phase===`running`&&et(t).length>0;l.research.classList.toggle(`news`,ie),p(`research`,re||[u(t)?.at===`call`?`Find clients and funding`:ie&&!te(t)?`A new idea to investigate`:`Research, papers and calls`]),f(t),!E&&!e.isBlocking()&&D()},refreshPace:g,refreshSign:f,say:k,hideMessage:function(){E=!1,n.classList.remove(`visible`)},hideMessageLater:A,announce:function(n){if(n.length===0)return;let r=n.find(e=>`cardId`in e&&e.type!==`clientReady`),i=r?.cardId?F(r.cardId):void 0;j(n,i);let a=i&&!I(t.state())?i:void 0,o=n.some(e=>e.type===`trained`||e.type===`adapted`)?io(t.state())?`A client in your Network would pay for a model.`:ao(t.state()).length?`A past client would pay for a better model. Call them from Network.`:``:``,s=n.filter(e=>!a||e!==r).map(_).concat(o).filter(Boolean).join(` `);s&&k(s),a&&e.reveal(a,y(r)),n.some(e=>e.type===`ended`)&&e.openEnding()},openDesk:P,showUnsaved(e){W(`#unsaved`).hidden=!e},highlight(e){l.research.classList.toggle(`hovered`,e===`research`),l.computing.classList.toggle(`hovered`,e===`computing`)}}}var th=e=>`<svg viewBox="-8 -42 236 50" aria-hidden="true">
  <mask id="${e}"><path class="line" pathLength="1" d="M224-4C160-42 50-48-2 2"/></mask>
  <path class="stroke" mask="url(#${e})" d="M223-6C160-44 48-50-1-2L3 2C53-44 160-38 221-4Z"/>
  <path class="head" d="M2-15 0 0 16-4"/>
</svg>`;function nh(e,t,n,r){let i=G(`span`,{},G(`mark`,{},n),` ${r} `,G(`mark`,{},`bank.`));return i.insertAdjacentHTML(`beforeend`,th(`${e}-arrow`)),G(`p`,{className:e},G(`img`,{src:`./art/intro/${e}.webp`,alt:``,draggable:!1}),`${t} `,i)}var rh=()=>G(`div`,{className:`attention`},nh(`coins`,`I took my`,`money`,`to the`),nh(`river`,`I watched the`,`river`,`from the`)),ih=[`June 2017. A hand lifts a printed paper, “Attention Is All You Need”, from a sunlit desk.`,`$10,000 in savings. A bedroom PC. An idea. The researcher holds the paper and looks across the bedroom at the computer.`,`In the evening, the researcher types at the glowing monitor with a hopeful smile.`],ah=Math.floor(n/i),oh=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],sh=()=>[om(`A paper that changes`,`everything`,[[`June 2017. A team of AI researchers has just published a paper introducing a new kind of neural network called the `,sm(`Transformer.`)],[`Teaching computers to understand human language is difficult. Even translating a simple sentence can be tricky when the same word has different meanings.`],rh(),[`The Transformer learns which words to pay attention to when interpreting others. This mechanism is called `,sm(`attention.`)],[`The result? Better translations, faster training and the possibility of building much larger AI models.`]],`You have a feeling this is just the beginning.`),om(`Starting`,`small`,[[`You have `,sm(`${q(n)} in savings`),`, a bedroom computer and a copy of the Transformer paper. Your own version of it already works.`],[`You’ll need money to buy datasets, upgrade your computing power and cover your `,sm(`${q(i)} monthly expenses`),`.`],[`Your `,G(`b`,{},`first dataset is free`),`. Train models, find clients and reinvest your earnings into better technology.`]],`Without income, your savings will last ${oh[ah]??ah} month${ah===1?``:`s`}.`)];function ch(e){let{host:t,dialogs:n,reader:i}=e,a=cm(`#intro`,function(){a.close(),o?.()}),o;function s(i,l=r,u=!1){o=i,n.isOpen()&&n.close();let d=t.savedRun(),f=ih.map(e=>G(`img`,{src:`./art/intro/june-2017.webp`,alt:e,draggable:!1})),p=G(`input`,{value:l,maxLength:24,id:`lab-name`,autocomplete:`off`}),m=G(`form`,{onsubmit:t=>{t.preventDefault(),a.close(),e.onNamed(p.value,()=>s(i,p.value,!0))}},G(`button`,{type:`button`,className:`plain`,onclick:a.previous},K(`back`),`Back`),G(`div`,{},G(`label`,{htmlFor:`lab-name`},`Name your lab`),p,G(`button`,{className:`primary`},`Next`,K(`back`))),G(`button`,{type:`button`,className:`plain`,onclick:c},`How to play`),...d&&!I(d)?[G(`p`,{},`Your current run stays saved until you start training in the new one. Then it is replaced for good.`)]:[]),h=G(`p`,{className:`caption`},`Somewhere, the big labs are reading it too.`);a.open({pictures:f,over:[h],pages:sh(),finale:m,skip:`Skip intro`,seen:u,onFinale(){p.focus(),p.select()}})}function c(){let[e]=b;n.open(`How to play`,[G(`p`,{},`“Attention Is All You Need” describes the Transformer. You start with a working version of it. At the research desk you find new techniques, and combining the right cards invents new architectures.`),G(`p`,{className:`links`},G(`button`,{type:`button`,onclick:()=>i.readCard(F(`transformer`))},`Learn more`),i.paperLink(`transformer`)),G(`p`,{},`Train models, sell them and keep paying your bills until ${nl}.`),G(`p`,{},G(`b`,{},`Singularity Index`),` measures how capable your best model is. The first lab to reach ${e.score} wins ${q(e.cash)}.`)])}return{open:s,isOpen:a.isOpen}}function lh(e){let{host:t,dialogs:n,reader:r}=e,i=W(`#start`),a=(e,t,n=``)=>G(`button`,{type:`button`,className:n,onclick:t},e);function o(){t.music.setMode(`menu`);let n=t.savedRun(),r=n&&G(`button`,{type:`button`,className:`primary`,onclick:e.onResume},I(n)?`See final review`:`Continue`,...function(e){let t=R(e);return[[e.lab,J(e.day)],[q(e.cash),...t?[`Singularity Index ${t.score}`]:[]]].map(e=>G(`small`,{},e.join(` · `)))}(n));i.replaceChildren(G(`h1`,{id:`start-title`},G(`span`,{},`Singularity`),` Tycoon`),G(`p`,{},`Build an AI lab from your bedroom.`),G(`nav`,{ariaLabel:`Main menu`},...r?[r]:[],a(`New game`,e.onNewGame,r?``:`primary`),a(`Settings`,()=>l()),a(`Credits`,u))),document.body.classList.add(`at-start`),i.open||i.showModal(),i.querySelector(`button`).focus()}i.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.preventDefault()}),i.addEventListener(`cancel`,e=>e.preventDefault());function s(){n.open(`Menu`,[G(`nav`,{className:`menu`,ariaLabel:`Menu`},a(`Resume`,n.close,`primary`),a(`Settings`,()=>l(s)),a(`Main menu`,()=>{n.close(),o()}))]),W(`#dialog .menu button`).focus()}function c(e,t,n){let r=G(`output`,{},`${Math.round(t.volume()*100)}%`),i=G(`input`,{type:`range`,min:`0`,max:`100`,step:`5`,value:String(Math.round(t.volume()*100)),oninput:()=>{t.setVolume(Number(i.value)/100),r.textContent=`${i.value}%`}});return n&&i.addEventListener(`change`,n),G(`label`,{},e,i,r)}function l(e=n.close){let r=G(`input`,{type:`checkbox`,checked:es(),onchange:()=>ns(r.checked)});n.open(`Settings`,[G(`div`,{className:`settings`},c(`Music`,t.music),c(`Sound effects`,t.sfx,()=>t.sfx.chime()),G(`label`,{},`Reduce motion`,r)),G(`footer`,{},a(`Done`,e,`primary`))],e),W(`#dialog input`).focus()}function u(){n.open(`Credits`,[G(`h3`,{},`Research`),G(`p`,{},`The game starts from “Attention Is All You Need”. `,r.paperLink(`transformer`)),G(`p`,{},`Every research card names the real paper behind it. Papers you have come across are listed under Cards, Research, Papers.`),G(`h3`,{},`Music`),G(`p`,{},`Menu: “June 2017”, played with grand piano recordings from the `,G(`a`,{href:`https://github.com/sgossner/VCSL`,target:`_blank`,rel:`noopener noreferrer`},`Versilian Community Sample Library`),` (CC0).`),G(`p`,{},`Gameplay: “Warm Rhodes Loop”.`),G(`h3`,{},`Typefaces`),G(`p`,{},`Fraunces and Nunito Sans, both under the SIL Open Font License.`)])}return{openStart:o,closeStart:function(){document.body.classList.remove(`at-start`),i.close()},openMenu:s,isOpen:()=>i.open}}var uh=new Map([[`transformer`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="tr-notes"
     role="img" aria-labelledby="tr-title tr-description">
  <title id="tr-title">How two networks read “I took my money to the bank”</title>
  <desc id="tr-description">A recurrent layer processes seven words in sequence. A Transformer network can read all seven words in parallel. The thickest example attention arrow connects bank to money, a clue to its meaning.</desc>
  <style>
    .tr-notes { display: block; width: 100%; color: #492e1d; }
    .tr-notes text { fill: currentColor; font: bold 43px 'Fraunces', Georgia, serif; }
    .tr-notes .tr-note { font: italic 35px Georgia, serif; }

    /* Both rows start together. Keep the recurrent steps evenly spaced as the loop changes speed. */
    .tr-step, .tr-pass, .tr-wash, .tr-web, .tr-clue, .tr-detail {
      --cycle: 9s;
      animation-duration: var(--cycle);
      animation-iteration-count: infinite;
      animation-delay: calc(var(--cycle) * var(--step, 0) / 14);
      animation-fill-mode: backwards;
    }
    .tr-step { animation-name: tr-step; opacity: 0; }
    .tr-pass { animation-name: tr-pass; stroke-dasharray: 1; opacity: 0; }
    .tr-wash { animation-name: tr-wash; }
    .tr-web { animation-name: tr-web; stroke-dasharray: 1; }
    .tr-clue { animation-name: tr-clue; stroke-dasharray: 1; }
    .tr-detail { animation-name: tr-detail; }
    @keyframes tr-step {
      0%, 5%, 22%, 100% { opacity: 0; }
      7%, 13% { opacity: 1; }
    }
    @keyframes tr-pass {
      0%, 10% { stroke-dashoffset: 1; }
      13%, 100% { stroke-dashoffset: 0; }
      13% { opacity: 1; }
      19%, 100% { opacity: 0; }
    }
    @keyframes tr-wash {
      0%, 5%, 34%, 100% { opacity: 0; }
      8%, 20% { opacity: .9; }
    }
    @keyframes tr-web {
      0%, 6% { stroke-dashoffset: 1; }
      20%, 100% { stroke-dashoffset: 0; }
      0%, 24% { opacity: 1; }
      38%, 100% { opacity: 0; }
    }
    @keyframes tr-clue {
      0%, 24% { stroke-dashoffset: 1; }
      40%, 100% { stroke-dashoffset: 0; }
      0%, 90% { opacity: 1; }
      99%, 100% { opacity: 0; }
    }
    @keyframes tr-detail {
      0%, 5%, 94%, 100% { opacity: 1; }
      12%, 25% { opacity: .14; }
      41% { opacity: 1; }
    }
    [data-motion="reduced"] .tr-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.tr-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="tr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="tr-hatch" width="17" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(39)">
      <path d="M1 0L2 23M6 4L5 22M10 0V15M15 0L14 23" stroke="#fff7db" stroke-width="2" opacity=".37"/>
    </pattern>
    <radialGradient id="tr-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <linearGradient id="tr-cream" x2=".12" y2="1">
      <stop stop-color="#fff7e4"/><stop offset="1" stop-color="#f7e3be"/>
    </linearGradient>
    <filter id="tr-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="tr-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- A slightly bowed edge, repeated in both rows. -->
    <path id="tr-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="tr-row">
      <use href="#tr-tile" transform="translate(74) scale(.74 1)"/>
      <use href="#tr-tile" transform="translate(228) scale(1.35 1) rotate(-1)"/>
      <use href="#tr-tile" transform="translate(396) rotate(1)"/>
      <use href="#tr-tile" transform="translate(584) scale(1.75 1)"/>
      <use href="#tr-tile" transform="translate(764) scale(.86 1) rotate(-1)"/>
      <use href="#tr-tile" transform="translate(913) scale(1.11 1)"/>
      <use href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)"/>
    </g>
    <g id="tr-words" style="font: bold 41px 'Fraunces', Georgia, serif; fill: #432916; text-anchor: middle" transform="translate(0 13)">
      <text x="74">I</text><text x="228">took</text><text x="396">my</text>
      <text x="584">money</text><text x="764">to</text><text x="913">the</text><text x="1091">bank</text>
    </g>
    <path id="tr-arrow" d="M-17 1Q-6-2 15 0 M5-9L16 0 5 9" pathLength="1"/>
    <g id="tr-links">
      <use href="#tr-arrow" x="136"/><use href="#tr-arrow" x="321"/><use href="#tr-arrow" x="471"/>
      <use href="#tr-arrow" x="696"/><use href="#tr-arrow" x="832"/><use href="#tr-arrow" x="994"/>
    </g>
    <path id="tr-focus" d="M1091 469C998 314 668 299 584 465" pathLength="1"/>
    <marker id="tr-tip" viewBox="0 0 16 16" markerWidth="6" markerHeight="6" refX="14" refY="8" orient="auto">
      <path d="M0 0L16 8 0 16 4 8Z" fill="#466f91"/>
    </marker>
  </defs>

  <rect width="1200" height="650" fill="url(#tr-paper)"/>
  <rect width="1200" height="650" fill="url(#tr-grid)"/>
  <g filter="url(#tr-pencil)" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#f3b07b" d="M35 55Q125 47 463 49L451 60 461 68Q229 67 32 73L38 65Z"/>
    <path fill="#a8c9dc" d="M36 292Q205 287 534 285L528 296 539 307Q170 306 34 312L40 301Z"/>
    <path d="M36 237Q414 234 1163 238" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <g fill="#a07041" opacity=".22">
      <use href="#tr-row" y="161"/><use href="#tr-row" y="528"/>
    </g>
    <g stroke="#724728" stroke-width="1.7" fill="url(#tr-cream)">
      <use href="#tr-row" y="155"/><use href="#tr-row" y="522"/>
    </g>
    <use href="#tr-links" y="155" stroke="#bf6b40" stroke-width="5" fill="none"/>
    <g transform="translate(0 522)">
      <use href="#tr-tile" transform="translate(584) scale(1.75 1)" fill="#94bad9" stroke="#405878" stroke-width="1.8"/>
      <use href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)" fill="#ffd16c" stroke="#ab6723" stroke-width="1.8"/>
      <use href="#tr-row" fill="url(#tr-hatch)"/>
    </g>
  </g>
  <g class="tr-detail" filter="url(#tr-pencil)">
    <g fill="none" stroke="#466f91" stroke-width="3.3" opacity=".8" marker-end="url(#tr-tip)">
      <path d="M1091 471C932 298 168 301 75 468"/>
      <path d="M1091 471C940 337 319 319 228 468"/>
      <path d="M1091 471C956 366 474 356 396 468"/>
      <path d="M1091 471C1024 394 800 396 764 468"/>
      <path d="M1091 471C1040 419 943 422 913 468"/>
    </g>
    <use href="#tr-focus" stroke="#386b9f" stroke-width="14" fill="none"/>
    <use href="#tr-focus" stroke="url(#tr-hatch)" stroke-width="13" fill="none"/>
    <path d="M565 438L582 476 617 453 586 458Z" fill="#305c8c"/>
    <circle cx="1091" cy="473" r="11" fill="#ffcc58" stroke="#90501e" stroke-width="3"/>
  </g>
  <path d="M218 614Q279 611 349 605Q366 605 360 620L351 623Z" fill="#35689a"/>

  <g fill="#ee9656" stroke="#ae4e25" stroke-width="2" transform="translate(0 155)">
    <use class="tr-step" href="#tr-tile" transform="translate(74) scale(.74 1)"/>
    <use class="tr-step" href="#tr-tile" transform="translate(228) scale(1.35 1) rotate(-1)" style="--step:1"/>
    <use class="tr-step" href="#tr-tile" transform="translate(396) rotate(1)" style="--step:2"/>
    <use class="tr-step" href="#tr-tile" transform="translate(584) scale(1.75 1)" style="--step:3"/>
    <use class="tr-step" href="#tr-tile" transform="translate(764) scale(.86 1) rotate(-1)" style="--step:4"/>
    <use class="tr-step" href="#tr-tile" transform="translate(913) scale(1.11 1)" style="--step:5"/>
    <use class="tr-step" href="#tr-tile" transform="translate(1091) scale(1.45 1) rotate(.6)" style="--step:6"/>
    <g fill="none" stroke="#833816" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <use class="tr-pass" href="#tr-arrow" x="136"/>
      <use class="tr-pass" href="#tr-arrow" x="321" style="--step:1"/>
      <use class="tr-pass" href="#tr-arrow" x="471" style="--step:2"/>
      <use class="tr-pass" href="#tr-arrow" x="696" style="--step:3"/>
      <use class="tr-pass" href="#tr-arrow" x="832" style="--step:4"/>
      <use class="tr-pass" href="#tr-arrow" x="994" style="--step:5"/>
    </g>
  </g>
  <use class="tr-wash" href="#tr-row" y="522" fill="#8bbadc" stroke="#31587b" stroke-width="2" opacity="0"/>
  <g class="tr-web" fill="none" stroke="#467aa8" stroke-width="4" stroke-linecap="round" opacity="0">
    <path pathLength="1" d="M74 473Q269 307 584 473"/>
    <path pathLength="1" d="M228 473Q446 247 913 473"/>
    <path pathLength="1" d="M396 473Q313 363 74 473"/>
    <path pathLength="1" d="M584 473Q412 217 228 473"/>
    <path pathLength="1" d="M764 473Q855 348 1091 473"/>
    <path pathLength="1" d="M913 473Q621 338 396 473"/>
  </g>
  <use class="tr-clue" href="#tr-focus" stroke="#174c82" stroke-width="8" stroke-linecap="round" fill="none" opacity="0"/>
  <use href="#tr-row" y="155" fill="url(#tr-hatch)"/>
  <use href="#tr-words" y="155"/><use href="#tr-words" y="522"/>
  <text x="40" y="65">Recurrent network</text>
  <text x="1160" y="65" text-anchor="end" class="tr-note">One word at a time</text>
  <text x="40" y="303">Transformer network</text>
  <text x="1160" y="303" text-anchor="end" class="tr-note">All words in parallel</text>
  <text x="388" y="626" class="tr-note">Thicker lines show stronger attention.</text>
  <rect width="1200" height="650" filter="url(#tr-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`causal-pretraining`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="cp-notes"
     role="img" aria-labelledby="cp-title cp-description">
  <title id="cp-title">Predicting the next word in “I took my money to the bank”</title>
  <desc id="cp-description">The mask hides the next word and everything after it. After “I took my”, the text reveals “money”. After “I took my money”, the answer is “to”, even though the example model predicted “back” was more likely. These examples show two positions that can be trained in parallel.</desc>
  <style>
    .cp-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .cp-notes .cp-heading { font-size: 43px; }
    .cp-notes .cp-note { font: italic 35px Georgia, serif; }
    .cp-notes .cp-chart { font-size: 37px; }
    /* Each half of the loop examines one position. With no motion the first answer stays visible. */
    .cp-turn { --offset: 0s; }
    .cp-later { --offset: -7s; opacity: 0; }
    .cp-turn, .cp-bars, .cp-answer, .cp-guess, .cp-percent, .cp-check {
      animation-duration: 14s;
      animation-delay: var(--offset);
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
    .cp-turn { animation-name: cp-turn; }
    .cp-bars { animation-name: cp-grow; transform-box: fill-box; transform-origin: left center; }
    .cp-percent { animation-name: cp-percent; }
    .cp-answer { animation-name: cp-answer; }
    .cp-guess { animation-name: cp-guess; opacity: 0; }
    .cp-check { animation-name: cp-check; stroke-dasharray: 1; }
    @keyframes cp-turn {
      0%, 46% { opacity: 1; }
      50%, 96% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes cp-grow {
      0%, 6%, 100% { transform: scaleX(0); }
      17%, 50% { transform: scaleX(1); }
    }
    @keyframes cp-percent {
      0%, 12%, 100% { opacity: 0; }
      17%, 50% { opacity: 1; }
    }
    @keyframes cp-guess {
      0%, 25%, 100% { opacity: 1; }
      28%, 95% { opacity: 0; }
    }
    @keyframes cp-answer {
      0%, 26%, 100% { opacity: 0; }
      30%, 50% { opacity: 1; }
    }
    @keyframes cp-check {
      0%, 29%, 100% { stroke-dashoffset: 1; }
      33%, 50% { stroke-dashoffset: 0; }
    }
    [data-motion="reduced"] .cp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.cp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="cp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="cp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <pattern id="cp-mask" width="13" height="13" patternTransform="rotate(38)" patternUnits="userSpaceOnUse">
      <rect width="13" height="13" fill="#dbd4bf"/>
      <path d="M2 0L3 13M6 3L6 13" stroke="#92876d" stroke-width="2" opacity=".7"/>
    </pattern>
    <radialGradient id="cp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="cp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="cp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="cp-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="cp-tiles">
      <use href="#cp-tile" transform="translate(90) scale(1.04 1)"/>
      <use href="#cp-tile" transform="translate(245) scale(1.66 1) rotate(-1)"/>
      <use href="#cp-tile" transform="translate(412) scale(1.27 1) rotate(1)"/>
      <use href="#cp-tile" transform="translate(598) scale(2.06 1)"/>
      <use href="#cp-tile" transform="translate(785) scale(1.26 1) rotate(-1)"/>
      <use href="#cp-tile" transform="translate(935) scale(1.32 1)"/>
      <use href="#cp-tile" transform="translate(1092) scale(1.42 1) rotate(.6)"/>
    </g>
    <g id="cp-target" stroke="#a9651c" stroke-width="2">
      <use href="#cp-tile" fill="#ffd373"/><use href="#cp-tile" fill="url(#cp-shade)"/>
    </g>
    <g id="cp-bar">
      <path id="cp-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#cp-stroke" fill="url(#cp-shade)"/>
    </g>
    <path id="cp-tick" class="cp-check" pathLength="1" d="M0-1Q7 6 13 16Q26-7 45-20" stroke="#346445"
          fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"/>
  </defs>
  <rect width="1200" height="650" fill="url(#cp-paper)"/>
  <rect width="1200" height="650" fill="url(#cp-grid)"/>
  <g filter="url(#cp-pencil)">
    <path fill="#f3b07b" d="M35 55Q125 47 525 49L517 60 529 68Q229 67 32 73L38 65Z"/>
    <path fill="#a8c9dc" d="M36 271Q205 266 461 264L452 275 466 286Q170 285 34 291L40 280Z"/>
    <path d="M36 227Q414 224 1163 228" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <use href="#cp-tiles" y="156" fill="#a07041" opacity=".22"/>
    <use href="#cp-tiles" y="150" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <g fill="url(#cp-mask)" stroke="#877151" stroke-width="1.5">
      <rect x="866" y="36" width="56" height="32" rx="6"/>
      <use href="#cp-tile" transform="translate(935 150) scale(1.32 1)"/>
      <use href="#cp-tile" transform="translate(1092 150) scale(1.42 1) rotate(.6)"/>
    </g>
    <use href="#cp-tiles" y="150" fill="url(#cp-shade)"/>
    <path d="M236 314V567" fill="none" stroke="#936444" stroke-width="3"/>
  </g>
  <text class="cp-heading" x="40" y="65">Predict the next word</text>
  <text class="cp-note" x="938" y="64">Hidden words</text>
  <g text-anchor="middle" transform="translate(0 164)">
    <text x="90">I</text><text x="245">took</text><text x="412">my</text>
  </g>
  <text class="cp-heading" x="40" y="282">Model predictions</text>
  <text class="cp-note" x="1160" y="282" text-anchor="end">Example probabilities</text>

  <!-- Each unit of probability is 14 units of pencil stroke. -->
  <g class="cp-turn">
    <g filter="url(#cp-pencil)">
      <use href="#cp-target" transform="translate(598 150) scale(2.06 1)"/>
      <use href="#cp-tile" transform="translate(785 150) scale(1.26 1) rotate(-1)" fill="url(#cp-mask)" stroke="#877151" stroke-width="1.5"/>
    </g>
    <text class="cp-guess" x="598" y="164" text-anchor="middle">?</text>
    <g class="cp-chart">
      <g text-anchor="end">
        <text x="209" y="353">money</text><text x="209" y="418">time</text>
        <text x="209" y="483">bag</text><text x="209" y="548">other</text>
      </g>
      <g class="cp-bars" fill="#5487b3" transform="translate(0)">
        <use href="#cp-bar" transform="translate(239 340) scale(6.3 1)"/>
        <use href="#cp-bar" transform="translate(239 405) scale(3.5 1)"/>
        <use href="#cp-bar" transform="translate(239 470) scale(2.1 1)"/>
        <use href="#cp-bar" transform="translate(239 535) scale(2.1 1)"/>
      </g>
      <g class="cp-percent">
        <text x="893" y="353">45%</text><text x="613" y="418">25%</text>
        <text x="473" y="483">15%</text><text x="473" y="548">15%</text>
      </g>
    </g>
    <g class="cp-answer">
      <text x="598" y="164" text-anchor="middle">money</text>
      <use href="#cp-bar" transform="translate(239 340) scale(6.3 1)" fill="#66935f"/>
      <use href="#cp-tick" x="1008" y="339"/>
    </g>
  </g>

  <g class="cp-turn cp-later">
    <text x="598" y="164" text-anchor="middle">money</text>
    <use href="#cp-target" transform="translate(785 150) scale(1.26 1) rotate(-1)"/>
    <text class="cp-guess" x="785" y="164" text-anchor="middle">?</text>
    <g class="cp-chart">
      <g text-anchor="end">
        <text x="209" y="353">back</text><text x="209" y="418">to</text>
        <text x="209" y="483">out</text><text x="209" y="548">other</text>
      </g>
      <g class="cp-bars" fill="#5487b3">
        <use href="#cp-bar" transform="translate(239 340) scale(5.6 1)"/>
        <use href="#cp-bar" transform="translate(239 405) scale(4.2 1)"/>
        <use href="#cp-bar" transform="translate(239 470) scale(2.1 1)"/>
        <use href="#cp-bar" transform="translate(239 535) scale(2.1 1)"/>
      </g>
      <g class="cp-percent">
        <text x="823" y="353">40%</text><text x="683" y="418">30%</text>
        <text x="473" y="483">15%</text><text x="473" y="548">15%</text>
      </g>
    </g>
    <g class="cp-answer">
      <text x="785" y="164" text-anchor="middle">to</text>
      <use href="#cp-bar" transform="translate(239 405) scale(4.2 1)" fill="#66935f"/>
      <use href="#cp-tick" x="798" y="404"/>
    </g>
  </g>
  <text x="600" y="620" text-anchor="middle" class="cp-note">The text itself gives us the answer.</text>
  <rect width="1200" height="650" filter="url(#cp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`masked-pretraining`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="mp-notes"
     role="img" aria-labelledby="mp-title mp-description">
  <title id="mp-title">Predicting a hidden word using clues on both sides</title>
  <desc id="mp-description">In “I took my ___ to the bank”, the model predicts “money”. When “bank” changes to “library”, the model predicts “books” instead. The words before the blank stay the same. The probabilities are illustrative.</desc>
  <style>
    .mp-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .mp-notes .mp-heading { font-size: 43px; }
    .mp-notes .mp-note { font: italic 35px Georgia, serif; }
    .mp-notes .mp-chart { font-size: 37px; }

    /* The arrows and question mark repeat for each sentence. The still shows the bank example. */
    .mp-clue { animation: mp-draw 7s ease-in-out infinite; stroke-dasharray: 1; }
    .mp-guess { animation: mp-guess 7s ease-in-out infinite; opacity: 0; }
    .mp-turn { --offset: 0s; }
    .mp-later { --offset: -7s; opacity: 0; }
    .mp-turn, .mp-bars, .mp-percent, .mp-answer, .mp-check {
      animation-duration: 14s;
      animation-delay: var(--offset);
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
    .mp-turn { animation-name: mp-turn; }
    .mp-bars { animation-name: mp-grow; transform-box: fill-box; transform-origin: left center; }
    .mp-percent { animation-name: mp-percent; }
    .mp-answer { animation-name: mp-answer; }
    .mp-check { animation-name: mp-check; stroke-dasharray: 1; }
    @keyframes mp-draw {
      0%, 6% { stroke-dashoffset: 1; }
      26%, 100% { stroke-dashoffset: 0; }
      0%, 92% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes mp-guess {
      0%, 56% { opacity: 1; }
      60%, 97% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes mp-turn {
      0%, 46% { opacity: 1; }
      50%, 96% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes mp-grow {
      0%, 12%, 100% { transform: scaleX(0); }
      22%, 50% { transform: scaleX(1); }
    }
    @keyframes mp-percent {
      0%, 18%, 100% { opacity: 0; }
      22%, 50% { opacity: 1; }
    }
    @keyframes mp-answer {
      0%, 29%, 50%, 100% { opacity: 0; }
      32%, 46% { opacity: 1; }
    }
    @keyframes mp-check {
      0%, 31%, 100% { stroke-dashoffset: 1; }
      35%, 50% { stroke-dashoffset: 0; }
    }
    [data-motion="reduced"] .mp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.mp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="mp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="mp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="mp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="mp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="mp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="mp-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="mp-tiles">
      <use href="#mp-tile" transform="translate(83) scale(.96 1)"/>
      <use href="#mp-tile" transform="translate(227) scale(1.6 1) rotate(-1)"/>
      <use href="#mp-tile" transform="translate(386) scale(1.25 1) rotate(1)"/>
      <use href="#mp-tile" transform="translate(575) scale(2.2 1)"/>
      <use href="#mp-tile" transform="translate(761) scale(1.18 1) rotate(-1)"/>
      <use href="#mp-tile" transform="translate(898) scale(1.25 1)"/>
      <use href="#mp-tile" transform="translate(1065) scale(1.84 1) rotate(.6)"/>
    </g>
    <g id="mp-target" stroke="#a9651c" stroke-width="2">
      <use href="#mp-tile" fill="#ffd373"/><use href="#mp-tile" fill="url(#mp-shade)"/>
    </g>
    <g id="mp-bar">
      <path id="mp-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#mp-stroke" fill="url(#mp-shade)"/>
    </g>
    <path id="mp-tick" pathLength="1" d="M0-1Q7 6 13 16Q26-7 45-20" stroke="#346445"
          fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"/>
  </defs>
  <rect width="1200" height="650" fill="url(#mp-paper)"/>
  <rect width="1200" height="650" fill="url(#mp-grid)"/>
  <g filter="url(#mp-pencil)">
    <path fill="#f3b07b" d="M35 46Q125 39 583 40L574 51 587 59Q229 58 32 64L38 56Z"/>
    <path fill="#a8c9dc" d="M36 304Q205 299 461 297L452 308 466 319Q170 318 34 324L40 313Z"/>
    <path d="M36 259Q414 256 1163 260" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <use href="#mp-tiles" y="196" fill="#a07041" opacity=".22"/>
    <use href="#mp-tiles" y="190" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#mp-tiles" y="190" fill="url(#mp-shade)"/>
    <use href="#mp-target" transform="translate(575 190) scale(2.2 1)"/>
    <path d="M236 339V570" fill="none" stroke="#936444" stroke-width="3"/>
    <g fill="none" stroke="#46799b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <path class="mp-clue" pathLength="1" d="M227 131 C268 66 459 61 529 131 L504 127 M529 131 L524 108"/>
      <path class="mp-clue" pathLength="1" d="M1065 131 C981 46 708 54 621 131 L646 127 M621 131 L628 108"/>
    </g>
  </g>
  <text class="mp-heading" x="40" y="56">Predict the hidden word</text>
  <g text-anchor="middle" transform="translate(0 204)">
    <text x="83">I</text><text x="227">took</text><text x="386">my</text>
    <text class="mp-guess" x="575">?</text>
    <text x="761">to</text><text x="898">the</text>
  </g>
  <text class="mp-heading" x="40" y="315">Model predictions</text>
  <text class="mp-note" x="1160" y="315" text-anchor="end">Example probabilities</text>

  <!-- Each percentage point is nine units of pencil stroke. -->
  <g class="mp-turn">
    <text x="1065" y="204" text-anchor="middle">bank</text>
    <g class="mp-chart">
      <g text-anchor="end">
        <text x="209" y="378">money</text>
        <text x="209" y="438">card</text>
        <text x="209" y="498">bag</text>
        <text x="209" y="558">other</text>
      </g>
      <g class="mp-bars" fill="#5487b3">
        <use href="#mp-bar" transform="translate(239 365) scale(7.2 1)"/>
        <use href="#mp-bar" transform="translate(239 425) scale(0.9 1)"/>
        <use href="#mp-bar" transform="translate(239 485) scale(0.45 1)"/>
        <use href="#mp-bar" transform="translate(239 545) scale(0.45 1)"/>
      </g>
      <g class="mp-percent">
        <text x="983" y="378">80%</text>
        <text x="353" y="438">10%</text>
        <text x="308" y="498">5%</text>
        <text x="308" y="558">5%</text>
      </g>
    </g>
    <g class="mp-answer">
      <text x="575" y="204" text-anchor="middle">money</text>
      <use href="#mp-bar" transform="translate(239 365) scale(7.2 1)" fill="#66935f"/>
      <use href="#mp-tick" class="mp-check" x="1100" y="365"/>
    </g>
  </g>

  <g class="mp-turn mp-later">
    <text x="1065" y="204" text-anchor="middle">library</text>
    <g class="mp-chart">
      <g text-anchor="end">
        <text x="209" y="378">books</text>
        <text x="209" y="438">laptop</text>
        <text x="209" y="498">bag</text>
        <text x="209" y="558">other</text>
      </g>
      <g class="mp-bars" fill="#5487b3">
        <use href="#mp-bar" transform="translate(239 365) scale(6.75 1)"/>
        <use href="#mp-bar" transform="translate(239 425) scale(1.35 1)"/>
        <use href="#mp-bar" transform="translate(239 485) scale(0.45 1)"/>
        <use href="#mp-bar" transform="translate(239 545) scale(0.45 1)"/>
      </g>
      <g class="mp-percent">
        <text x="938" y="378">75%</text>
        <text x="398" y="438">15%</text>
        <text x="308" y="498">5%</text>
        <text x="308" y="558">5%</text>
      </g>
    </g>
    <g class="mp-answer">
      <text x="575" y="204" text-anchor="middle">books</text>
      <use href="#mp-bar" transform="translate(239 365) scale(6.75 1)" fill="#66935f"/>
      <use href="#mp-tick" class="mp-check" x="1055" y="365"/>
    </g>
  </g>
  <text x="600" y="620" text-anchor="middle" class="mp-note">Words on both sides help predict the missing word.</text>
  <rect width="1200" height="650" filter="url(#mp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`gpt-decoder`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="gd-notes"
     role="img" aria-labelledby="gd-title gd-description">
  <title id="gd-title">Generating text one word at a time</title>
  <desc id="gd-description">The decoder starts with “I took my money” and predicts “to”. It reads the longer sentence to predict “the”, then repeats the process to predict “bank”. Each gold tile becomes part of the next input. Three layers are shown for simplicity.</desc>
  <style>
    .gd-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .gd-notes .gd-heading { font-size: 43px; }
    .gd-notes .gd-note { font: italic 35px Georgia, serif; }
    .gd-notes .gd-layer { font-size: 36px; fill: #264964; }

    /* Three passes, each 28% of the loop. Hold the sentence together before resetting. */
    .gd-pulse { opacity: 0; animation: gd-light 18s ease-in-out var(--delay) infinite; }
    @keyframes gd-light {
      0%, 6%, 28%, 34%, 56%, 62%, 100% { opacity: 0; }
      3%, 31%, 59% { opacity: 1; }
    }
    .gd-to { --delay: 0s; --end: 764px; --reveal: gd-to; }
    .gd-the { --delay: 5.04s; --end: 906px; --reveal: gd-the; }
    .gd-bank { --delay: 10.08s; --end: 1079px; --reveal: gd-bank; }
    /* Match the pencil curves in SVG coordinates, including when the page is zoomed. */
    .gd-word {
      transform: translateX(var(--end));
      animation: gd-across 18s cubic-bezier(.45,.9,.55,1) var(--delay) infinite backwards, var(--reveal) 18s ease-in-out infinite;
    }
    .gd-rise {
      transform: translateY(134px);
      animation: gd-rise 18s cubic-bezier(.45,0,.55,.1) var(--delay) infinite backwards;
    }
    @keyframes gd-across {
      0%, 18% { transform: translateX(399px); }
      27%, 100% { transform: translateX(var(--end)); }
    }
    @keyframes gd-rise {
      0%, 18% { transform: translateY(529px); }
      27%, 100% { transform: translateY(134px); }
    }
    @keyframes gd-to {
      0%, 11%, 100% { opacity: 0; }
      13%, 97% { opacity: 1; }
    }
    @keyframes gd-the {
      0%, 39%, 100% { opacity: 0; }
      41%, 97% { opacity: 1; }
    }
    @keyframes gd-bank {
      0%, 67%, 100% { opacity: 0; }
      69%, 97% { opacity: 1; }
    }
    .gd-route {
      opacity: 0; fill: none; stroke: #a9651c; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round;
      animation: gd-route 18s ease-in-out var(--delay) infinite;
    }
    @keyframes gd-route {
      0%, 13%, 28%, 100% { opacity: 0; }
      17%, 25% { opacity: 1; }
    }
    .gd-still { opacity: 0; }
    [data-motion="reduced"] .gd-notes * { animation: none; }
    [data-motion="reduced"] .gd-notes .gd-still { opacity: 1; }
    @media (prefers-reduced-motion: reduce) {
      svg.gd-notes:root * { animation: none; }
      svg.gd-notes:root .gd-still { opacity: 1; }
    }
  </style>
  <defs>
    <pattern id="gd-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="gd-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="gd-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="gd-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="gd-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="gd-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="gd-input">
      <use href="#gd-tile" transform="translate(85) scale(1 1)"/>
      <use href="#gd-tile" transform="translate(236) scale(1.67 1) rotate(-1)"/>
      <use href="#gd-tile" transform="translate(399) scale(1.27 1) rotate(1)"/>
      <use href="#gd-tile" transform="translate(585) scale(2.07 1)"/>
    </g>
    <g id="gd-gold" filter="url(#gd-pencil)">
      <use href="#gd-tile" y="6" fill="#a07041" opacity=".22"/>
      <use href="#gd-tile" fill="#ffd373" stroke="#a9651c" stroke-width="2"/>
      <use href="#gd-tile" fill="url(#gd-shade)"/>
    </g>
    <path id="gd-box" d="M-187-31 Q-24-34 187-31 Q200-31 200-18 L199 18 Q199 31 186 31 Q18 34-187 31 Q-200 31-200 18 L-200-18 Q-200-30-187-31Z"/>
    <g id="gd-layer-box" filter="url(#gd-pencil)">
      <use href="#gd-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#gd-box" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#gd-box" fill="url(#gd-shade)"/>
    </g>
    <path id="gd-down" d="M0 0L1 30 M-11 19L1 31 13 18" fill="none" stroke="#426988" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Stop the line just under the word row, at the arrowhead. -->
    <path id="gd-first" d="M399 529 C709 529 759 495 764 190"/>
    <path id="gd-second" d="M399 529 C830 529 901 495 906 190"/>
    <path id="gd-third" d="M399 529 C976 529 1073 495 1079 190"/>
    <path id="gd-tip" d="M-15 209L0 190 15 210"/>
    <g id="gd-last-route">
      <use href="#gd-third"/>
      <use href="#gd-tip" x="1079"/>
    </g>
    <g id="gd-last-word">
      <use href="#gd-gold" transform="scale(1.7 1)"/>
      <text y="14">bank</text>
    </g>
  </defs>

  <rect width="1200" height="650" fill="url(#gd-paper)"/>
  <rect width="1200" height="650" fill="url(#gd-grid)"/>
  <g filter="url(#gd-pencil)">
    <path fill="#f3b07b" d="M35 44Q125 37 401 38L393 49 407 57Q230 56 32 62L38 54Z"/>
    <use href="#gd-input" y="140" fill="#a07041" opacity=".22"/>
    <use href="#gd-input" y="134" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#gd-input" y="134" fill="url(#gd-shade)"/>
    <use href="#gd-down" x="399" y="188"/>
    <use href="#gd-down" x="399" y="444"/>
    <rect x="822" y="27" width="49" height="34" rx="7" fill="#ffd373" stroke="#a9651c" stroke-width="2"/>
    <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="gd-heading" x="40" y="55">Generating text</text>
  <text class="gd-note" x="889" y="56">Generated words</text>
  <g text-anchor="middle" transform="translate(0 148)">
    <text x="85">I</text><text x="236">took</text><text x="399">my</text><text x="585">money</text>
  </g>

  <g class="gd-layer" text-anchor="middle">
    <g transform="translate(399 261) rotate(-.5)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: .28s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
    <g transform="translate(399 332) rotate(.4)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: .84s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
    <g transform="translate(399 403) rotate(-.3)">
      <use href="#gd-layer-box"/>
      <use href="#gd-box" class="gd-pulse" style="--delay: 1.4s" fill="#ffdf91"/>
      <text y="12">Decoder layer</text>
    </g>
  </g>
  <text class="gd-note" x="279" y="540" text-anchor="end">Next word</text>

  <g text-anchor="middle">
    <g class="gd-to">
      <g class="gd-route"><use href="#gd-first"/><use href="#gd-tip" x="764"/></g>
      <g class="gd-word"><g class="gd-rise">
        <use href="#gd-gold" transform="scale(1.14 1)"/>
        <text y="14">to</text>
      </g></g>
    </g>
    <g class="gd-the">
      <g class="gd-route"><use href="#gd-second"/><use href="#gd-tip" x="906"/></g>
      <g class="gd-word"><g class="gd-rise">
        <use href="#gd-gold" transform="scale(1.33 1)"/>
        <text y="14">the</text>
      </g></g>
    </g>
    <g class="gd-bank">
      <use href="#gd-last-route" class="gd-route"/>
      <g class="gd-word"><g class="gd-rise"><use href="#gd-last-word"/></g></g>
    </g>
    <g class="gd-still">
      <use href="#gd-last-route" fill="none" stroke="#a9651c" stroke-width="5"/>
      <use href="#gd-last-word" x="399" y="529"/>
    </g>
  </g>
  <text x="600" y="628" text-anchor="middle" class="gd-note">Each new word becomes part of the next prediction.</text>
  <rect width="1200" height="650" filter="url(#gd-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`bert-encoder`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="be-notes"
     role="img" aria-labelledby="be-title be-description">
  <title id="be-title">Classifying a movie review with a BERT-style encoder</title>
  <desc id="be-description">Each word can attend to words on both sides. Three encoder layers light up in sequence, then a classifier labels “The movie was really good” as positive. When “really” changes to “not”, the link to “good” strengthens and the classifier labels the review negative.</desc>
  <style>
    .be-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .be-notes .be-heading { font-size: 43px; }
    .be-notes .be-note { font: italic 35px Georgia, serif; }
    .be-notes .be-stack { font-size: 36px; fill: #294c3a; }

    /* Each review gets the same eight-second pass. Reduced motion shows “not good”. */
    .be-scene { animation: be-scene 16s ease-in-out infinite; }
    .be-positive { opacity: 0; }
    .be-negative { animation-delay: -8s; }
    @keyframes be-scene {
      0%, 50%, 100% { opacity: 0; }
      2%, 48% { opacity: 1; }
    }
    .be-emphasis { animation: be-emphasis 8s ease-in-out infinite; }
    @keyframes be-emphasis {
      0%, 17% { opacity: 1; }
      34%, 97% { opacity: .25; }
      100% { opacity: 1; }
    }
    .be-links path, .be-links use, .be-strong { animation: be-draw 8s ease-in-out infinite; }
    .be-tips { animation: be-tips 8s ease-in-out infinite; }
    @keyframes be-draw {
      0%, 6% { stroke-dasharray: 0 1; stroke-dashoffset: -.5; opacity: 0; }
      10% { opacity: 1; }
      21%, 94% { stroke-dasharray: 1 0; stroke-dashoffset: 0; opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes be-tips {
      0%, 17%, 100% { opacity: 0; }
      22%, 94% { opacity: 1; }
    }
    .be-pulse { opacity: 0; fill: #ffe192; animation: be-pulse 8s ease-in-out var(--delay) infinite; }
    @keyframes be-pulse {
      0%, 15%, 100% { opacity: 0; }
      7% { opacity: 1; }
    }
    .be-result { animation: be-result 8s ease-in-out infinite; }
    @keyframes be-result {
      0%, 53%, 96%, 100% { opacity: 0; }
      61%, 91% { opacity: 1; }
    }
    [data-motion="reduced"] .be-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.be-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="be-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="be-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="be-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="be-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="be-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="be-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="be-input">
      <use href="#be-tile" transform="translate(178) scale(1.63 .84) rotate(-.6)"/>
      <use href="#be-tile" transform="translate(389) scale(2.15 .84) rotate(.6)"/>
      <use href="#be-tile" transform="translate(600) scale(1.55 .84)"/>
      <use href="#be-tile" transform="translate(808) scale(2.12 .84) rotate(-.6)"/>
      <use href="#be-tile" transform="translate(1026) scale(1.82 .84) rotate(.6)"/>
    </g>
    <path id="be-layer" d="M-468-27 Q-205-30 468-27 Q482-27 482-14 L481 14 Q481 27 468 27 Q20 29-468 27 Q-482 27-482 14 L-482-14 Q-482-27-468-27Z"/>
    <g id="be-layer-box" filter="url(#be-pencil)">
      <use href="#be-layer" y="5" fill="#796043" opacity=".22"/>
      <use href="#be-layer" fill="#bed6b6" stroke="#527656" stroke-width="3"/>
      <use href="#be-layer" fill="url(#be-shade)"/>
    </g>
    <path id="be-chip" d="M-122-28 Q-10-30 122-28 Q135-28 135-15 L134 14 Q134 28 121 28 Q-18 29-122 28 Q-134 28-134 14 L-135-15 Q-135-28-122-28Z"/>
    <path id="be-down" d="M0 0L1 21 M-9 12L1 22 11 11" fill="none" stroke="#527656" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="be-pair" pathLength="1" d="M821 103 Q915 31 1015 103"/>
    <path id="be-pair-tips" d="M824 86L821 103 839 103 M997 103L1015 103 1011 85"/>
  </defs>

  <rect width="1200" height="650" fill="url(#be-paper)"/>
  <rect width="1200" height="650" fill="url(#be-grid)"/>
  <g filter="url(#be-pencil)">
    <path fill="#f3b07b" d="M35 41Q125 34 498 36L489 46 502 55Q230 54 32 59L38 51Z"/>
    <use href="#be-input" y="158" fill="#a07041" opacity=".22"/>
    <use href="#be-input" y="152" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#be-input" y="152" fill="url(#be-shade)"/>
    <g transform="translate(0 198)">
      <use href="#be-down" x="178"/><use href="#be-down" x="389"/><use href="#be-down" x="600"/>
      <use href="#be-down" x="808"/><use href="#be-down" x="1026"/>
    </g>
    <use href="#be-down" x="600" y="414"/>
    <use href="#be-down" x="600" y="504"/>
    <path d="M35 601Q533 598 1160 601" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="be-heading" x="40" y="51">Analyzing sentiment</text>

  <!-- Draw each connection from its midpoint out to the two words. -->
  <g fill="none" stroke="#46799b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <g class="be-links">
      <path pathLength="1" d="M178 103 Q275 39 369 103"/>
      <path pathLength="1" d="M441 103 Q514 53 590 103"/>
      <path pathLength="1" d="M612 103 Q707 41 795 103"/>
      <path pathLength="1" d="M395 103 C601 19 896 -8 1075 103"/>
      <use href="#be-pair" stroke-width="5"/>
    </g>
    <g class="be-tips">
      <path d="M182 88L178 103 194 103 M353 103L369 103 365 88 M445 88L441 103 457 103 M574 103L590 103 586 88"/>
      <path d="M616 88L612 103 628 103 M779 103L795 103 791 88 M401 87L395 103 411 104 M1059 104L1075 103 1070 87"/>
      <use href="#be-pair-tips"/>
    </g>
    <g class="be-scene be-negative" stroke="#285b89" stroke-width="8">
      <use class="be-strong" href="#be-pair"/>
      <use class="be-tips" href="#be-pair-tips"/>
    </g>
  </g>
  <g text-anchor="middle">
    <text x="178" y="166">The</text><text x="389" y="166">movie</text>
    <text x="600" y="166">was</text><text x="1026" y="166">good</text>

    <g class="be-stack">
      <g transform="translate(600 254) rotate(-.14)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 1.65s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 318) rotate(.12)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 2.3s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 382) rotate(-.1)">
        <use href="#be-layer-box"/>
        <use href="#be-layer" class="be-pulse" style="--delay: 2.95s"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(600 470)">
        <g filter="url(#be-pencil)">
          <use href="#be-chip" y="5" fill="#796043" opacity=".22"/>
          <use href="#be-chip" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
          <use href="#be-chip" fill="url(#be-shade)"/>
        </g>
        <use href="#be-chip" class="be-pulse" style="--delay: 3.6s"/>
        <text y="12" fill="#264964">Classifier</text>
      </g>
    </g>

    <use href="#be-chip" x="600" y="560" fill="#fff0d6" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 9"/>
    <g class="be-scene be-positive">
      <text x="808" y="166">really</text>
      <g class="be-result" transform="translate(600 560)">
        <use href="#be-chip" fill="#99c896" stroke="#416c40" stroke-width="3" filter="url(#be-pencil)"/>
        <use href="#be-chip" fill="url(#be-shade)"/>
        <text y="13" fill="#214626">Positive</text>
      </g>
    </g>
    <g class="be-scene be-negative">
      <use href="#be-tile" class="be-emphasis" transform="translate(808 152) scale(2.12 .84) rotate(-.6)"
           fill="#ffd373" stroke="#a9651c" stroke-width="2" filter="url(#be-pencil)"/>
      <text x="808" y="166">not</text>
      <g class="be-result" transform="translate(600 560)">
        <use href="#be-chip" fill="#e8a68d" stroke="#a6543d" stroke-width="3" filter="url(#be-pencil)"/>
        <use href="#be-chip" fill="url(#be-shade)"/>
        <text y="13" fill="#682e20">Negative</text>
      </g>
    </g>
  </g>
  <text x="600" y="636" text-anchor="middle" class="be-note">The meaning of a word depends on the words around it.</text>
  <rect width="1200" height="650" filter="url(#be-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`knowledge-distillation`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="kd-notes"
     role="img" aria-labelledby="kd-title kd-description">
  <title id="kd-title">Learning from a teacher through knowledge distillation</title>
  <desc id="kd-description">A large teacher and a smaller student both predict “money” in “I took my ___ to the bank”. The teacher gives money, card, bag and other words probabilities of 80%, 10%, 5% and 5%. The student starts at 45%, 10%, 35% and 10%. After training to imitate the teacher, the student gives 76%, 12%, 6% and 6% while staying small. These probabilities are illustrative.</desc>
  <style>
    .kd-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .kd-notes .kd-heading { font-size: 43px; }
    .kd-notes .kd-note { font: italic 35px Georgia, serif; }
    .kd-notes .kd-chart { font-size: 36px; font-variant-numeric: tabular-nums; }

    /* Both networks predict once. Only the student changes in the two training steps. */
    .kd-notes .kd-animated { animation-duration: 18s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }
    .kd-flash { opacity: 0; animation-name: kd-flash; animation-delay: var(--delay); }
    .kd-learning { opacity: 0; animation-name: kd-learning; animation-delay: var(--delay); }
    .kd-arrow { stroke-dasharray: 1; animation-name: kd-arrow; }
    .kd-head { animation-name: kd-head; }
    .kd-prob { transform: scaleX(var(--after)); animation-name: kd-prob; }
    .kd-teacher { animation-name: kd-teacher; }
    .kd-first { opacity: 0; animation-name: kd-first; }
    .kd-middle { opacity: 0; animation-name: kd-middle; }
    .kd-last { animation-name: kd-last; }
    .kd-training { opacity: 0; animation-name: kd-training; }
    @keyframes kd-flash {
      0%, 5%, 100% { opacity: 0; }
      2.5% { opacity: 1; }
    }
    @keyframes kd-learning {
      0%, 37%, 45%, 56%, 64%, 100% { opacity: 0; }
      41%, 60% { opacity: 1; }
    }
    @keyframes kd-arrow {
      0%, 29% { stroke-dashoffset: 1; opacity: 0; }
      30% { opacity: 1; }
      38%, 95% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: 0; opacity: 0; }
    }
    @keyframes kd-head {
      0%, 36%, 100% { opacity: 0; }
      39%, 95% { opacity: 1; }
    }
    @keyframes kd-prob {
      0%, 10%, 100% { transform: scaleX(0); }
      18%, 41% { transform: scaleX(var(--before)); }
      51%, 60% { transform: scaleX(var(--mid)); }
      71%, 96% { transform: scaleX(var(--after)); }
    }
    @keyframes kd-teacher {
      0%, 15%, 100% { opacity: 0; }
      18%, 96% { opacity: 1; }
    }
    @keyframes kd-first {
      0%, 15%, 42%, 100% { opacity: 0; }
      18%, 39% { opacity: 1; }
    }
    @keyframes kd-middle {
      0%, 49%, 61%, 100% { opacity: 0; }
      52%, 58% { opacity: 1; }
    }
    @keyframes kd-last {
      0%, 69%, 100% { opacity: 0; }
      72%, 96% { opacity: 1; }
    }
    @keyframes kd-training {
      0%, 42%, 69%, 100% { opacity: 0; }
      45%, 66% { opacity: 1; }
    }
    [data-motion="reduced"] .kd-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.kd-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="kd-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="kd-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="kd-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="kd-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="kd-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="kd-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="kd-tiles">
      <use href="#kd-tile" transform="translate(83) scale(.96 1)"/>
      <use href="#kd-tile" transform="translate(227) scale(1.6 1) rotate(-1)"/>
      <use href="#kd-tile" transform="translate(386) scale(1.25 1) rotate(1)"/>
      <use href="#kd-tile" transform="translate(575) scale(2.2 1)"/>
      <use href="#kd-tile" transform="translate(761) scale(1.18 1) rotate(-1)"/>
      <use href="#kd-tile" transform="translate(898) scale(1.25 1)"/>
      <use href="#kd-tile" transform="translate(1065) scale(1.84 1) rotate(.6)"/>
    </g>
    <g id="kd-target" stroke="#a9651c" stroke-width="2">
      <use href="#kd-tile" fill="#ffd373"/><use href="#kd-tile" fill="url(#kd-shade)"/>
    </g>
    <g id="kd-bar">
      <path id="kd-stroke" d="M2-16 Q33-18 83-16 Q103-19 99 4 Q100 18 92 16 Q50 19 1 16Z"/>
      <use href="#kd-stroke" fill="url(#kd-shade)"/>
    </g>
    <path id="kd-layer" d="M-163-12 Q-24-15 162-12 Q174-12 174-3 L173 4 Q173 13 162 12 Q18 14-163 12 Q-174 12-174 4 L-174-4 Q-174-12-163-12Z"/>
    <g id="kd-block">
      <use href="#kd-layer" y="4" fill="#796043" stroke="none" opacity=".22"/>
      <use href="#kd-layer" stroke-width="2.6"/>
      <use href="#kd-layer" fill="url(#kd-shade)" stroke="none"/>
    </g>
    <g id="kd-labels" text-anchor="end">
      <text x="156" y="402">money</text>
      <text x="156" y="454">card</text>
      <text x="156" y="506">bag</text>
      <text x="156" y="558">other</text>
    </g>
    <path id="kd-curve" pathLength="1" d="M578 395 C608 310 646 261 745 282"/>
  </defs>

  <rect width="1200" height="650" fill="url(#kd-paper)"/>
  <rect width="1200" height="650" fill="url(#kd-grid)"/>
  <g filter="url(#kd-pencil)">
    <path fill="#f3b07b" d="M35 42Q125 35 576 37L568 48 580 56Q229 55 32 61L38 53Z"/>
    <use href="#kd-tiles" transform="translate(0 121) scale(1 .82)" fill="#a07041" opacity=".22"/>
    <use href="#kd-tiles" transform="translate(0 115) scale(1 .82)" fill="#fff0d6" stroke="#724728" stroke-width="1.7"/>
    <use href="#kd-tiles" transform="translate(0 115) scale(1 .82)" fill="url(#kd-shade)"/>
    <use href="#kd-target" transform="translate(575 115) scale(2.2 .82)"/>
    <path fill="#a8c9dc" d="M189 194Q271 187 390 190L383 201 395 209Q302 208 186 213L192 204Z"/>
    <path fill="#bed6b6" d="M805 193Q892 188 1015 190L1008 200 1019 209Q906 207 802 213L811 203Z"/>
    <g fill="#bad7e6" stroke="#426988" transform="translate(290 0)">
      <use href="#kd-block" transform="translate(0 238) rotate(-.5)"/>
      <use href="#kd-block" transform="translate(0 268) rotate(.3)"/>
      <use href="#kd-block" transform="translate(0 298) rotate(-.3)"/>
      <use href="#kd-block" transform="translate(0 328) rotate(.4)"/>
    </g>
    <g fill="#bed6b6" stroke="#527656" transform="translate(910 0) scale(.74 1)">
      <use href="#kd-block" transform="translate(0 268) rotate(.5)"/>
      <use href="#kd-block" transform="translate(0 298) rotate(-.5)"/>
    </g>
    <path d="M35 358L544 357 M658 358L1164 356 M35 583Q530 579 1160 584" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
    <path d="M176 367V566 M786 367V566" fill="none" stroke="#936444" stroke-width="3"/>
  </g>
  <text class="kd-heading" x="40" y="53">Learning from a teacher</text>
  <text class="kd-note" x="1160" y="52" text-anchor="end">Example probabilities</text>
  <g text-anchor="middle">
    <text x="83" y="129">I</text><text x="227" y="129">took</text><text x="386" y="129">my</text>
    <text x="575" y="129">?</text><text x="761" y="129">to</text><text x="898" y="129">the</text><text x="1065" y="129">bank</text>
    <text x="290" y="205" fill="#264964">Teacher</text><text x="910" y="205" fill="#294c3a">Student</text>
  </g>
  <g fill="#ffdf91">
    <g transform="translate(290 0)">
      <use href="#kd-layer" y="238" class="kd-animated kd-flash" style="--delay: .1s"/>
      <use href="#kd-layer" y="268" class="kd-animated kd-flash" style="--delay: .43s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-flash" style="--delay: .76s"/>
      <use href="#kd-layer" y="328" class="kd-animated kd-flash" style="--delay: 1.09s"/>
    </g>
    <g transform="translate(910 0) scale(.74 1)">
      <use href="#kd-layer" y="268" class="kd-animated kd-flash" style="--delay: .43s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-flash" style="--delay: .94s"/>
      <use href="#kd-layer" y="268" class="kd-animated kd-learning" style="--delay: 0s"/>
      <use href="#kd-layer" y="298" class="kd-animated kd-learning" style="--delay: .55s"/>
    </g>
  </g>
  <g fill="none" stroke="#b8771f" stroke-linecap="round" stroke-linejoin="round" stroke-width="8">
    <use href="#kd-curve" class="kd-animated kd-arrow"/>
    <path class="kd-animated kd-head" d="M722 259L745 282 714 295"/>
  </g>

  <!-- Both charts share a zero point within their column and a scale of 3.6 units per percent. -->
  <g class="kd-chart">
    <use href="#kd-labels"/>
    <g transform="translate(179 0) scale(.036 1)" fill="#5487b3">
      <use href="#kd-bar" y="389" class="kd-animated kd-prob" style="--before:80; --mid:80; --after:80"/>
      <use href="#kd-bar" y="441" class="kd-animated kd-prob" style="--before:10; --mid:10; --after:10"/>
      <use href="#kd-bar" y="493" class="kd-animated kd-prob" style="--before:5; --mid:5; --after:5"/>
      <use href="#kd-bar" y="545" class="kd-animated kd-prob" style="--before:5; --mid:5; --after:5"/>
    </g>
    <g text-anchor="end" class="kd-animated kd-teacher">
      <text x="562" y="402">80%</text><text x="562" y="454">10%</text>
      <text x="562" y="506">5%</text><text x="562" y="558">5%</text>
    </g>
    <g transform="translate(610 0)">
      <use href="#kd-labels"/>
      <g transform="translate(179 0) scale(.036 1)" fill="#629064">
        <use href="#kd-bar" y="389" class="kd-animated kd-prob" style="--before:45; --mid:62; --after:76"/>
        <use href="#kd-bar" y="441" class="kd-animated kd-prob" style="--before:10; --mid:11; --after:12"/>
        <use href="#kd-bar" y="493" class="kd-animated kd-prob" style="--before:35; --mid:19; --after:6"/>
        <use href="#kd-bar" y="545" class="kd-animated kd-prob" style="--before:10; --mid:8; --after:6"/>
      </g>
      <g text-anchor="end" class="kd-animated kd-first">
        <text x="562" y="402">45%</text><text x="562" y="454">10%</text>
        <text x="562" y="506">35%</text><text x="562" y="558">10%</text>
      </g>
      <g text-anchor="end" class="kd-animated kd-middle">
        <text x="562" y="402">62%</text><text x="562" y="454">11%</text>
        <text x="562" y="506">19%</text><text x="562" y="558">8%</text>
      </g>
      <g text-anchor="end" class="kd-animated kd-last">
        <text x="562" y="402">76%</text><text x="562" y="454">12%</text>
        <text x="562" y="506">6%</text><text x="562" y="558">6%</text>
      </g>
    </g>
  </g>
  <g text-anchor="middle" class="kd-note">
    <text x="600" y="626" class="kd-animated kd-first">Both models predict “money”.</text>
    <text x="600" y="626" class="kd-animated kd-training">The student learns from all the probabilities.</text>
    <text x="600" y="626" class="kd-animated kd-last">Similar predictions, fewer parameters.</text>
  </g>
  <rect width="1200" height="650" filter="url(#kd-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`dropout`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="dp-notes"
     role="img" aria-labelledby="dp-title dp-description">
  <title id="dp-title">Dropout during training and prediction</title>
  <desc id="dp-description">Three training examples use the same network. For each one, four different hidden neurons turn grey and their connections disappear. A gold pulse travels through the remaining connections. After training, dropout is switched off and the whole network is available for predictions.</desc>
  <style>
    .dp-notes { display: block; width: 100%; fill: #492e1d; font: bold 39px 'Fraunces', Georgia, serif; }
    .dp-notes .dp-heading { font-size: 43px; }
    .dp-notes .dp-note { font: italic 34px Georgia, serif; }
    .dp-lines { fill: none; stroke: #68513c; stroke-width: 3.2; stroke-opacity: .6; }
    .dp-signal { fill: none; stroke: #e99410; stroke-width: 7; }

    /* Three four-second examples followed by six seconds with dropout disabled. */
    .dp-scene { animation: dp-example 18s ease-in-out infinite; }
    .dp-2 { animation-delay: -14s; opacity: 0; }
    .dp-3 { animation-delay: -10s; opacity: 0; }
    .dp-4 { animation-name: dp-full; opacity: 0; }
    .dp-training { animation: dp-training 18s ease-in-out infinite; }
    @keyframes dp-example {
      0%, 20%, 100% { opacity: 1; }
      22.222%, 97.778% { opacity: 0; }
    }
    @keyframes dp-full {
      0%, 64.444%, 100% { opacity: 0; }
      66.667%, 97.778% { opacity: 1; }
    }
    @keyframes dp-training {
      0%, 64.444%, 100% { opacity: 1; }
      66.667%, 97.778% { opacity: 0; }
    }
    /* Reset the light beyond the edges of the network between passes. */
    .dp-beam { animation: dp-sweep 18s linear infinite; }
    @keyframes dp-sweep {
      0%, 4%, 23%, 26.222%, 45%, 48.444%, 67%, 72%, 100% { transform: translateX(0); }
      18%, 22%, 40.222%, 44%, 62.444%, 66%, 92%, 99% { transform: translateX(1140px); }
      0%, 18%, 26.222%, 40.222%, 48.444%, 62.444%, 72%, 92% { opacity: 1; }
      21%, 24%, 43%, 46%, 65%, 68%, 98%, 100% { opacity: 0; }
    }
    [data-motion="reduced"] .dp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.dp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="dp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="dp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="dp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="dp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="dp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <linearGradient id="dp-light">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset=".45" stop-color="white"/>
      <stop offset=".65" stop-color="white"/>
      <stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="dp-sweep" maskUnits="userSpaceOnUse" x="0" y="140" width="1200" height="440">
      <rect class="dp-beam" x="-60" y="140" width="170" height="440" fill="url(#dp-light)"/>
    </mask>

    <!-- A, B and C are the three sets of hidden neurons. A link belongs to every
         set it touches. Each training pass omits one set and all its links. -->
    <path id="dp-a" d="M147 220Q298 269 449 322M147 220Q298 378 449 541M147 358Q298 341 449 322M147 358Q298 450 449 541
        M147 496Q298 413 449 322M147 496Q298 522 449 541M449 322Q600 288 751 249M449 322Q600 396 751 468
        M449 541Q600 395 751 249M449 541Q600 504 751 468M751 249Q902 262 1053 281M751 249Q902 346 1053 435
        M751 468Q902 370 1053 281M751 468Q902 454 1053 435"/>
    <path id="dp-b" d="M147 220Q298 193 449 176M147 220Q298 345 449 468M147 358Q298 265 449 176M147 358Q298 417 449 468
        M147 496Q298 337 449 176M147 496Q298 478 449 468M449 176Q600 252 751 322M449 176Q600 285 751 395
        M449 468Q600 399 751 322M449 468Q600 432 751 395M751 322Q902 302 1053 281M751 322Q902 375 1053 435
        M751 395Q902 341 1053 281M751 395Q902 414 1053 435"/>
    <path id="dp-c" d="M147 220Q298 237 449 249M147 220Q298 313 449 395M147 358Q298 309 449 249M147 358Q298 374 449 395
        M147 496Q298 370 449 249M147 496Q298 446 449 395M449 249Q600 216 751 176M449 249Q600 400 751 541
        M449 395Q600 284 751 176M449 395Q600 468 751 541M751 176Q902 234 1053 281M751 176Q902 307 1053 435
        M751 541Q902 409 1053 281M751 541Q902 493 1053 435"/>
    <path id="dp-ab" d="M449 176Q600 209 751 249M449 176Q600 317 751 468M449 322Q600 320 751 322M449 322Q600 364 751 395
        M449 468Q600 356 751 249M449 468Q600 464 751 468M449 541Q600 428 751 322M449 541Q600 471 751 395"/>
    <path id="dp-ac" d="M449 249Q600 248 751 249M449 249Q600 357 751 468M449 322Q600 244 751 176M449 322Q600 429 751 541
        M449 395Q600 327 751 249M449 395Q600 436 751 468M449 541Q600 363 751 176M449 541Q600 536 751 541"/>
    <path id="dp-bc" d="M449 176Q600 176 751 176M449 176Q600 361 751 541M449 249Q600 281 751 322M449 249Q600 324 751 395
        M449 395Q600 360 751 322M449 395Q600 392 751 395M449 468Q600 323 751 176M449 468Q600 508 751 541"/>
    <g id="dp-net-1"><use href="#dp-b"/><use href="#dp-c"/><use href="#dp-bc"/></g>
    <g id="dp-net-2"><use href="#dp-a"/><use href="#dp-c"/><use href="#dp-ac"/></g>
    <g id="dp-net-3"><use href="#dp-a"/><use href="#dp-b"/><use href="#dp-ab"/></g>
    <g id="dp-net-4"><use href="#dp-a"/><use href="#dp-b"/><use href="#dp-c"/><use href="#dp-ab"/><use href="#dp-ac"/><use href="#dp-bc"/></g>

    <path id="dp-circle" d="M-1-28 C16-29 28-17 28-1 C29 15 16 28 1 28 C-15 29-29 16-28 0 C-29-16-16-27-1-28Z"/>
    <g id="dp-neuron">
      <use href="#dp-circle" y="5" fill="#94633c" stroke="none" opacity=".22"/>
      <use href="#dp-circle" stroke-width="3.5"/>
      <use href="#dp-circle" stroke="none" fill="url(#dp-shade)"/>
    </g>
    <g id="dp-off" filter="url(#dp-pencil)">
      <use href="#dp-circle" fill="#d9d4c7" stroke="#847d71" stroke-width="3.5"/>
      <use href="#dp-circle" fill="url(#dp-shade)"/>
      <path d="M-11-12Q0-1 12 11M11-12Q-1 2-12 12" fill="none" stroke="#71685e" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g id="dp-hidden">
      <use href="#dp-neuron" y="176"/><use href="#dp-neuron" y="249"/>
      <use href="#dp-neuron" y="322"/><use href="#dp-neuron" y="395"/>
      <use href="#dp-neuron" y="468"/><use href="#dp-neuron" y="541"/>
    </g>
    <g id="dp-nodes">
      <g fill="#a8cde6" stroke="#456c8d">
        <use href="#dp-neuron" x="147" y="220"/><use href="#dp-neuron" x="147" y="358"/><use href="#dp-neuron" x="147" y="496"/>
      </g>
      <g fill="#b4d2a7" stroke="#50714c">
        <use href="#dp-hidden" x="449"/><use href="#dp-hidden" x="751"/>
      </g>
      <g fill="#ffd478" stroke="#a56a24">
        <use href="#dp-neuron" x="1053" y="281"/><use href="#dp-neuron" x="1053" y="435"/>
      </g>
    </g>
  </defs>

  <rect width="1200" height="650" fill="url(#dp-paper)"/>
  <rect width="1200" height="650" fill="url(#dp-grid)"/>
  <g filter="url(#dp-pencil)">
    <path class="dp-training" fill="#f3b07b" d="M35 46Q125 39 473 42L465 53 478 61Q229 60 32 66L38 59Z"/>
    <path class="dp-scene dp-4" fill="#f3b07b" d="M35 46Q125 39 363 42L355 53 368 61Q229 60 32 66L38 59Z"/>
    <path d="M35 590Q550 586 1160 591" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <g text-anchor="middle" class="dp-note">
    <text x="147" y="119" fill="#335b7a">Input</text>
    <text x="600" y="119" fill="#395d39">Hidden layers</text>
    <text x="1053" y="119" fill="#895014">Output</text>
    <path d="M477 107L449 108 449 129 M723 107L751 108 751 129" fill="none" stroke="#66835f" stroke-width="3" stroke-linecap="round"/>
  </g>

  <g class="dp-scene dp-1">
    <text class="dp-heading" x="40" y="58">Training example 1</text>
    <use href="#dp-net-1" class="dp-lines"/>
    <use href="#dp-net-1" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-2">
    <text class="dp-heading" x="40" y="58">Training example 2</text>
    <use href="#dp-net-2" class="dp-lines"/>
    <use href="#dp-net-2" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-3">
    <text class="dp-heading" x="40" y="58">Training example 3</text>
    <use href="#dp-net-3" class="dp-lines"/>
    <use href="#dp-net-3" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>
  <g class="dp-scene dp-4">
    <text class="dp-heading" x="40" y="58">After training</text>
    <use href="#dp-net-4" class="dp-lines"/>
    <use href="#dp-net-4" class="dp-signal" mask="url(#dp-sweep)"/>
  </g>

  <use href="#dp-nodes" filter="url(#dp-pencil)"/>
  <use href="#dp-nodes" mask="url(#dp-sweep)" style="filter: brightness(1.16) saturate(1.35)"/>
  <g class="dp-scene dp-1">
    <use href="#dp-off" x="449" y="322"/><use href="#dp-off" x="449" y="541"/>
    <use href="#dp-off" x="751" y="249"/><use href="#dp-off" x="751" y="468"/>
  </g>
  <g class="dp-scene dp-2">
    <use href="#dp-off" x="449" y="176"/><use href="#dp-off" x="449" y="468"/>
    <use href="#dp-off" x="751" y="322"/><use href="#dp-off" x="751" y="395"/>
  </g>
  <g class="dp-scene dp-3">
    <use href="#dp-off" x="449" y="249"/><use href="#dp-off" x="449" y="395"/>
    <use href="#dp-off" x="751" y="176"/><use href="#dp-off" x="751" y="541"/>
  </g>
  <g class="dp-note dp-training">
    <use href="#dp-off" transform="translate(916 44) scale(.71)"/>
    <text x="954" y="56">Switched off</text>
    <text x="600" y="632" text-anchor="middle">Different neurons are switched off for each training example.</text>
  </g>
  <g class="dp-note dp-scene dp-4">
    <text x="1160" y="56" text-anchor="end">Dropout disabled</text>
    <text x="600" y="632" text-anchor="middle">The full network works together when making predictions.</text>
  </g>
  <rect width="1200" height="650" filter="url(#dp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`text-to-text-pretraining`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="tt-notes"
     role="img" aria-labelledby="tt-title tt-description">
  <title id="tt-title">One text-to-text format for three tasks</title>
  <desc id="tt-description">During pretraining, a single star replaces “really good” in “The movie was really good”. The model generates the missing phrase. After adaptation, the same review with a translation instruction produces “Der Film war wirklich gut”. With a sentiment instruction, the output is the word “positive”.</desc>
  <style>
    .tt-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .tt-notes .tt-heading { font-size: 43px; }
    .tt-notes .tt-note { font: italic 35px Georgia, serif; }
    .tt-notes .tt-instruction { font-size: 38px; fill: #264964; }

    /* Each scene gets seven seconds. The reduced-motion view keeps the completed pretraining example. */
    .tt-pretrain { --phase: 0s; }
    .tt-translate { --phase: -14s; opacity: 0; }
    .tt-sentiment { --phase: -7s; opacity: 0; }
    .tt-scene { animation: tt-scene 21s ease-in-out var(--phase) infinite; }
    .tt-word { animation: tt-word 21s ease-out calc(var(--phase) + var(--step, 0) * .36s) infinite; }
    .tt-instruction { animation: tt-instruction 7s ease-out infinite; }
    .tt-ending { opacity: 0; animation: tt-ending 21s ease-in-out infinite; }
    .tt-highlight { opacity: 0; animation: tt-highlight 21s ease-in-out infinite; }
    .tt-placeholder { animation: tt-placeholder 21s ease-in-out infinite; }
    .tt-caption { opacity: 0; animation: tt-caption 21s ease-in-out infinite; }
    @keyframes tt-caption {
      0%, 33.333%, 100% { opacity: 0; }
      35%, 98% { opacity: 1; }
    }
    .tt-glow { opacity: 0; animation: tt-glow 7s ease-in-out infinite; }
    .tt-flow {
      stroke-dasharray: 1;
      animation: tt-draw 7s ease-out var(--delay, 0s) infinite, tt-fade 7s ease-in-out infinite;
    }
    @keyframes tt-scene {
      0%, 33.333%, 100% { opacity: 0; }
      1.6%, 31.7% { opacity: 1; }
    }
    @keyframes tt-ending {
      0%, 7%, 33.333%, 100% { opacity: 1; }
      9%, 31.7% { opacity: 0; }
    }
    @keyframes tt-highlight {
      0%, 3%, 10%, 100% { opacity: 0; }
      5%, 8% { opacity: 1; }
    }
    @keyframes tt-placeholder {
      0%, 8%, 33.333%, 100% { opacity: 0; }
      10%, 31.7% { opacity: 1; }
    }
    @keyframes tt-instruction {
      0% { transform: translateX(-92px); opacity: 0; }
      12%, 100% { transform: translateX(0); opacity: 1; }
    }
    @keyframes tt-draw {
      0%, 26% { stroke-dashoffset: 1; }
      32%, 100% { stroke-dashoffset: 0; }
    }
    @keyframes tt-fade {
      0%, 25%, 100% { opacity: 0; }
      29%, 95% { opacity: 1; }
    }
    @keyframes tt-glow {
      0%, 30%, 43%, 100% { opacity: 0; }
      36% { opacity: 1; }
    }
    @keyframes tt-word {
      0%, 13.5%, 50%, 100% { opacity: 0; transform: translateY(-17px); }
      15%, 35% { opacity: 1; transform: translateY(0); }
    }
    [data-motion="reduced"] .tt-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.tt-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="tt-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="tt-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="tt-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="tt-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="tt-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="tt-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="tt-paper-tile" filter="url(#tt-pencil)">
      <use href="#tt-tile" y="6" fill="#a07041" opacity=".22" stroke="none"/>
      <use href="#tt-tile" stroke-width="1.7"/>
      <use href="#tt-tile" fill="url(#tt-shade)" stroke="none"/>
    </g>
    <g id="tt-phrase">
      <use href="#tt-paper-tile" transform="translate(808) scale(2.12 .91) rotate(-.6)"/>
      <use href="#tt-paper-tile" transform="translate(1026) scale(1.82 .91) rotate(.6)"/>
    </g>
    <path id="tt-star" d="M0-24Q5-5 24 0Q5 5 0 24Q-6 5-24 0Q-5-5 0-24Z" fill="#945817" stroke="#945817" stroke-linejoin="round" stroke-width="3"/>
    <path id="tt-task" d="M-226-35 Q-18-38 227-35 Q243-35 243-19 L242 19 Q242 35 226 35 Q-12 38-226 35 Q-242 35-242 18 L-243-20 Q-243-35-226-35Z"/>
    <g id="tt-blue" filter="url(#tt-pencil)">
      <use href="#tt-task" y="5" fill="#796043" opacity=".22"/>
      <use href="#tt-task" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#tt-task" fill="url(#tt-shade)"/>
    </g>
    <path id="tt-block" d="M-168-47Q-9-50 169-47Q189-47 189-27L188 28Q188 47 168 47Q24 50-169 47Q-189 47-189 27L-188-29Q-188-47-168-47Z"/>
    <path id="tt-arrow" pathLength="1" d="M0 0Q-2 17 1 36L-12 23M1 36L14 22" fill="none" stroke="#745687" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#tt-paper)"/>
  <rect width="1200" height="650" fill="url(#tt-grid)"/>
  <g filter="url(#tt-pencil)">
    <path fill="#f3b07b" d="M35 46Q125 39 177 42L169 53 182 61Q97 60 32 66L38 59Z"/>
    <path fill="#f3b07b" d="M35 437Q143 432 210 434L202 445 216 453Q98 452 32 457L38 450Z"/>
    <path d="M35 583Q530 579 1160 584" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  </g>
  <text class="tt-heading" x="40" y="58">Input</text>
  <text class="tt-heading" x="40" y="450">Output</text>

  <!-- The movie review stays in place. Only the missing phrase and the task instruction change. -->
  <g transform="translate(0 200)" text-anchor="middle">
    <g fill="#fff0d6" stroke="#724728">
      <use href="#tt-paper-tile" transform="translate(178) scale(1.63 .91) rotate(-.6)"/>
      <use href="#tt-paper-tile" transform="translate(389) scale(2.15 .91) rotate(.6)"/>
      <use href="#tt-paper-tile" transform="translate(600) scale(1.55 .91)"/>
    </g>
    <text x="178" y="14">The</text><text x="389" y="14">movie</text><text x="600" y="14">was</text>
    <g class="tt-ending">
      <use href="#tt-phrase" fill="#fff0d6" stroke="#724728"/>
      <use href="#tt-phrase" class="tt-highlight" fill="#ffd373" stroke="#a9651c"/>
      <text x="808" y="14">really</text><text x="1026" y="14">good</text>
    </g>
    <g class="tt-placeholder">
      <use href="#tt-task" transform="translate(910) scale(.85 1.16)" stroke-width="3" stroke="#a9651c" stroke-dasharray="10 8" fill="#ffebba" filter="url(#tt-pencil)"/>
      <use href="#tt-star" x="910"/>
    </g>
  </g>

  <g transform="translate(600 350)">
    <use href="#tt-arrow" y="-97" class="tt-flow"/>
    <g filter="url(#tt-pencil)">
      <use href="#tt-block" y="6" fill="#796043" opacity=".22"/>
      <use href="#tt-block" fill="#d9c8e6" stroke="#745687" stroke-width="3.5"/>
      <use href="#tt-block" fill="url(#tt-shade)"/>
    </g>
    <use href="#tt-block" class="tt-glow" fill="#f5e1fc"/>
    <text text-anchor="middle" y="15" class="tt-heading" fill="#543968">Model</text>
    <use href="#tt-arrow" y="62" class="tt-flow" style="--delay: .6s"/>
  </g>

  <g class="tt-scene tt-pretrain">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Pretraining</text>
    <use href="#tt-star" transform="translate(478 104) scale(.78)"/>
    <text class="tt-note" x="516" y="115">Placeholder</text>
    <g text-anchor="middle" transform="translate(0 510)">
      <g class="tt-word">
        <use href="#tt-paper-tile" transform="translate(379) scale(1.04 .91)" fill="#ffebba" stroke="#a9651c"/>
        <use href="#tt-star" x="379"/>
      </g>
      <g class="tt-word" style="--step: 1">
        <use href="#tt-paper-tile" transform="translate(560) scale(2.12 .91) rotate(-.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="560" y="14">really</text>
      </g>
      <g class="tt-word" style="--step: 2">
        <use href="#tt-paper-tile" transform="translate(778) scale(1.82 .91) rotate(.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="778" y="14">good</text>
      </g>
    </g>
    <text x="600" y="628" class="tt-note" text-anchor="middle">The model learns to generate missing sequences of words.</text>
  </g>
  <g class="tt-scene tt-translate">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Translation</text>
    <g transform="translate(600 99)" text-anchor="middle">
      <g class="tt-instruction"><use href="#tt-blue"/><text y="13">Translate to German</text></g>
    </g>
    <g text-anchor="middle" transform="translate(0 510)">
      <g class="tt-word" style="--step: 0">
        <use href="#tt-paper-tile" transform="translate(178) scale(1.63 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="178" y="14">Der</text>
      </g>
      <g class="tt-word" style="--step: 1">
        <use href="#tt-paper-tile" transform="translate(378) scale(1.96 .91) rotate(0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="378" y="14">Film</text>
      </g>
      <g class="tt-word" style="--step: 2">
        <use href="#tt-paper-tile" transform="translate(574) scale(1.55 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="574" y="14">war</text>
      </g>
      <g class="tt-word" style="--step: 3">
        <use href="#tt-paper-tile" transform="translate(798) scale(2.52 .91) rotate(0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="798" y="14">wirklich</text>
      </g>
      <g class="tt-word" style="--step: 4">
        <use href="#tt-paper-tile" transform="translate(1026) scale(1.61 .91) rotate(-0.6)" fill="#ffd373" stroke="#a9651c"/>
        <text x="1026" y="14">gut</text>
      </g>
    </g>
  </g>
  <g class="tt-scene tt-sentiment">
    <text class="tt-note" x="1160" y="55" text-anchor="end">Sentiment analysis</text>
    <g transform="translate(600 99)" text-anchor="middle">
      <g class="tt-instruction"><use href="#tt-blue"/><text y="13">Analyze sentiment</text></g>
    </g>
    <g text-anchor="middle" transform="translate(600 510)">
      <g class="tt-word">
        <use href="#tt-paper-tile" transform="scale(2.54 .91) rotate(-.4)" fill="#ffd373" stroke="#a9651c"/>
        <text y="14">positive</text>
      </g>
    </g>
  </g>
  <text class="tt-note tt-caption" x="600" y="628" text-anchor="middle">Different tasks, the same text-in, text-out format.</text>
  <rect width="1200" height="650" filter="url(#tt-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`t5-encoder-decoder`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="t5-notes"
     role="img" aria-labelledby="t5-title t5-description">
  <title id="t5-title">How a T5-style encoder and decoder translate a sentence</title>
  <desc id="t5-description">The encoder reads “Translate to German” and “The movie was really good” together. For each new word, the decoder uses cross-attention to consult the encoder and uses the words it has already generated. The translation builds up to “Der Film war wirklich gut”. The highlighted English words are illustrative.</desc>
  <style>
    .t5-notes { display: block; width: 100%; fill: #492e1d; font: bold 41px 'Fraunces', Georgia, serif; }
    .t5-notes .t5-note { font: italic 35px Georgia, serif; }
    .t5-notes .t5-stack { font-size: 36px; }

    /* Reveal the two stacks, encode once, then generate five words 2.5 seconds apart. */
    .t5-cover { opacity: 0; animation: t5-cover 20s ease-in-out infinite; }
    .t5-encoder { --start: 240px; animation: t5-open 20s ease-in-out infinite; }
    .t5-decoder { --start: -240px; animation: t5-open 20s ease-in-out infinite; }
    .t5-links { animation: t5-links 20s ease-in-out infinite; }
    @keyframes t5-cover {
      0%, 4%, 100% { opacity: 1; }
      6.5%, 98% { opacity: 0; }
    }
    @keyframes t5-open {
      0%, 5%, 100% { opacity: 0; transform: translateX(var(--start)) scale(.65); }
      8.5%, 97% { opacity: 1; transform: translateX(0) scale(1); }
    }
    @keyframes t5-links {
      0%, 8%, 100% { opacity: 0; }
      10%, 97% { opacity: 1; }
    }
    .t5-read { opacity: 0; fill: #ffe192; animation: t5-read 20s ease-in-out calc(var(--layer) * .55s) infinite; }
    @keyframes t5-read {
      0%, 9%, 14%, 100% { opacity: 0; }
      11.5% { opacity: 1; }
    }

    /* A highlighted source clue, a lavender pulse, then a new output tile. */
    .t5-clue { opacity: 0; animation: t5-clue 20s ease-in-out calc(var(--word) * 2.5s) infinite; }
    .t5-route { opacity: 0; animation: t5-route 20s ease-in-out calc(var(--word) * 2.5s) infinite; }
    @keyframes t5-clue {
      0%, 20%, 32.5%, 100% { opacity: 0; }
      22%, 30% { opacity: 1; }
    }
    @keyframes t5-route {
      0%, 26%, 32.5%, 100% { opacity: 0; }
      27.5%, 30% { opacity: 1; }
    }
    .t5-cross { opacity: 0; stroke-dasharray: .3 1; animation: t5-cross 20s ease-in-out infinite; }
    @keyframes t5-cross {
      0%, 20%, 32.5%, 45%, 57.5%, 70% { opacity: 0; stroke-dashoffset: .3; }
      21%, 33.5%, 46%, 58.5%, 71% { opacity: 1; }
      24%, 36.5%, 49%, 61.5%, 74% { opacity: 1; stroke-dashoffset: -1; }
      25%, 37.5%, 50%, 62.5%, 75%, 100% { opacity: 0; stroke-dashoffset: -1; }
    }
    .t5-write { opacity: 0; fill: #e6cef9; animation: t5-write 20s ease-in-out calc(var(--layer) * .24s) infinite; }
    @keyframes t5-write {
      0%, 23%, 27%, 35.5%, 39.5%, 48%, 52%, 60.5%, 64.5%, 73%, 77%, 100% { opacity: 0; }
      25%, 37.5%, 50%, 62.5%, 75% { opacity: 1; }
    }
    .t5-return { opacity: 0; stroke-dasharray: 1; animation: t5-return 20s ease-in-out infinite; }
    @keyframes t5-return {
      0%, 29%, 41.5%, 54%, 66.5% { stroke-dashoffset: 1; opacity: 0; }
      30%, 42.5%, 55%, 67.5% { opacity: 1; }
      32%, 44.5%, 57%, 69.5% { stroke-dashoffset: 0; opacity: 1; }
      33%, 45.5%, 58%, 70.5%, 100% { stroke-dashoffset: 0; opacity: 0; }
    }

    /* Keep previously generated words in place until the whole diagram resets. */
    .t5-result { animation: var(--reveal) 20s ease-out infinite; }
    @keyframes t5-Der {
      0%, 27.5%, 100% { opacity: 0; transform: translateY(-13px); }
      29.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-Film {
      0%, 40%, 100% { opacity: 0; transform: translateY(-13px); }
      42%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-war {
      0%, 52.5%, 100% { opacity: 0; transform: translateY(-13px); }
      54.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-wirklich {
      0%, 65%, 100% { opacity: 0; transform: translateY(-13px); }
      67%, 97% { opacity: 1; transform: translateY(0); }
    }
    @keyframes t5-gut {
      0%, 77.5%, 100% { opacity: 0; transform: translateY(-13px); }
      79.5%, 97% { opacity: 1; transform: translateY(0); }
    }
    .t5-reading { opacity: 0; animation: t5-reading 20s ease-in-out infinite; }
    .t5-writing { animation: t5-writing 20s ease-in-out infinite; }
    .t5-done { opacity: 0; animation: t5-done 20s ease-in-out infinite; }
    @keyframes t5-reading {
      0%, 18%, 100% { opacity: 1; }
      20%, 98% { opacity: 0; }
    }
    @keyframes t5-writing {
      0%, 20%, 82%, 100% { opacity: 0; }
      22%, 80% { opacity: 1; }
    }
    @keyframes t5-done {
      0%, 82%, 98%, 100% { opacity: 0; }
      84%, 96% { opacity: 1; }
    }
    [data-motion="reduced"] .t5-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.t5-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="t5-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="t5-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="t5-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="t5-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="t5-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="t5-tile" vector-effect="non-scaling-stroke"
          d="M-39-45 Q-4-47 38-45 Q50-45 50-28 L49 29 Q49 45 38 45 Q-5 47-38 45 Q-50 45-50 28 L-50-30 Q-50-44-39-45Z"/>
    <g id="t5-paper-tile" filter="url(#t5-pencil)">
      <use href="#t5-tile" y="6" fill="#a07041" opacity=".22" stroke="none"/>
      <use href="#t5-tile" stroke-width="1.7"/>
      <use href="#t5-tile" fill="url(#t5-shade)" stroke="none"/>
    </g>
    <path id="t5-task" d="M-226-35 Q-18-38 227-35 Q243-35 243-19 L242 19 Q242 35 226 35 Q-12 38-226 35 Q-242 35-242 18 L-243-20 Q-243-35-226-35Z"/>
    <g id="t5-blue" filter="url(#t5-pencil)">
      <use href="#t5-task" y="5" fill="#796043" opacity=".22"/>
      <use href="#t5-task" fill="#bad7e6" stroke="#426988" stroke-width="3"/>
      <use href="#t5-task" fill="url(#t5-shade)"/>
    </g>
    <path id="t5-block" d="M-168-47Q-9-50 169-47Q189-47 189-27L188 28Q188 47 168 47Q24 50-169 47Q-189 47-189 27L-188-29Q-188-47-168-47Z"/>
    <path id="t5-box" d="M-170-28Q-24-31 170-28Q183-28 183-15L182 15Q182 28 169 28Q18 31-170 28Q-183 28-183 15L-183-15Q-183-28-170-28Z"/>
    <g id="t5-layer" filter="url(#t5-pencil)">
      <use href="#t5-box" y="5" fill="#796043" stroke="none" opacity=".23"/>
      <use href="#t5-box" stroke-width="3"/>
      <use href="#t5-box" fill="url(#t5-shade)" stroke="none"/>
    </g>
    <path id="t5-loop" pathLength="1" d="M1087 394C1190 393 1194 260 1087 260L1106 244M1087 260L1104 278"/>
    <path id="t5-bridge" pathLength="1" d="M443 333Q560 329 681 333"/>
  </defs>

  <rect width="1200" height="650" fill="url(#t5-paper)"/>
  <rect width="1200" height="650" fill="url(#t5-grid)"/>
  <g transform="translate(600 49)" text-anchor="middle">
    <use href="#t5-blue" transform="scale(1 .9)"/>
    <text y="13" fill="#264964" font-size="38">Translate to German</text>
  </g>
  <g transform="translate(0 136)" text-anchor="middle">
    <g fill="#fff0d6" stroke="#724728">
      <use href="#t5-paper-tile" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" transform="translate(600) scale(1.55 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" transform="translate(808) scale(2.12 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" transform="translate(1026) scale(1.82 .84) rotate(-0.55)"/>
    </g>
    <g fill="#ffda83" stroke="#a9651c">
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 0" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 0" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 1" transform="translate(389) scale(2.15 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 2" transform="translate(600) scale(1.55 .84) rotate(-0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 3" transform="translate(808) scale(2.12 .84) rotate(0.55)"/>
      <use href="#t5-paper-tile" class="t5-clue" style="--word: 4" transform="translate(1026) scale(1.82 .84) rotate(-0.55)"/>
    </g>
    <text x="178" y="14">The</text>
    <text x="389" y="14">movie</text>
    <text x="600" y="14">was</text>
    <text x="808" y="14">really</text>
    <text x="1026" y="14">good</text>
  </g>
  <g class="t5-cover" transform="translate(600 326)" text-anchor="middle">
    <g filter="url(#t5-pencil)">
      <use href="#t5-block" y="6" fill="#796043" opacity=".22"/>
      <use href="#t5-block" fill="#d9c8e6" stroke="#745687" stroke-width="3.5"/>
      <use href="#t5-block" fill="url(#t5-shade)"/>
    </g>
    <text y="15" font-size="43" fill="#543968">Model</text>
  </g>

  <g transform="translate(240 326)" text-anchor="middle" class="t5-stack">
    <g class="t5-encoder" fill="#294c3a">
      <g transform="translate(0 -67) rotate(-0.32)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 0"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(0 0) rotate(0.26)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 1"/>
        <text y="12">Encoder layer</text>
      </g>
      <g transform="translate(0 67) rotate(-0.2)">
        <use href="#t5-layer" fill="#bed6b6" stroke="#527656"/>
        <use href="#t5-box" class="t5-read" style="--layer: 2"/>
        <text y="12">Encoder layer</text>
      </g>
    </g>
  </g>
  <g transform="translate(887 326)" text-anchor="middle" class="t5-stack">
    <g class="t5-decoder" fill="#264964">
      <g transform="translate(0 -67) rotate(-0.32)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 0"/>
        <text y="12">Decoder layer</text>
      </g>
      <g transform="translate(0 0) rotate(0.26)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 1"/>
        <text y="12">Decoder layer</text>
      </g>
      <g transform="translate(0 67) rotate(-0.2)">
        <use href="#t5-layer" fill="#bad7e6" stroke="#426988"/>
        <use href="#t5-box" class="t5-write" style="--layer: 2"/>
        <text y="12">Decoder layer</text>
      </g>
    </g>
  </g>

  <g class="t5-links" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M102 187Q100 198 116 198L217 199Q240 199 240 220M1114 187Q1116 199 1098 198Q705 195 261 199Q240 199 240 220L228 208M240 220L252 208"
          stroke="#527656" stroke-width="4.5"/>
    <use href="#t5-bridge" stroke="#bb9ace" stroke-width="9"/>
    <path d="M658 317L685 333 658 350" stroke="#84569d" stroke-width="7"/>
    <use href="#t5-bridge" class="t5-cross" stroke="#8d51bc" stroke-width="15"/>
    <text class="t5-note" x="563" y="302" text-anchor="middle" fill="#67417d">Cross-attention</text>
    <use href="#t5-loop" stroke="#b37c3d" stroke-width="5"/>
    <use href="#t5-loop" class="t5-return" stroke="#f1ad32" stroke-width="9"/>
    <g stroke="#a9651c" stroke-width="4.5">
      <path class="t5-route" style="--word: 0" d="M887 433C887 461 178 434 178 468L167 456M178 468L189 456"/>
      <path class="t5-route" style="--word: 1" d="M887 433C887 461 378 434 378 468L367 456M378 468L389 456"/>
      <path class="t5-route" style="--word: 2" d="M887 433C887 461 574 434 574 468L563 456M574 468L585 456"/>
      <path class="t5-route" style="--word: 3" d="M887 433C887 461 798 434 798 468L787 456M798 468L809 456"/>
      <path class="t5-route" style="--word: 4" d="M887 433C887 461 1026 434 1026 468L1015 456M1026 468L1037 456"/>
    </g>
  </g>
  <g text-anchor="middle" transform="translate(0 519)" fill="#ffd373" stroke="#a9651c">
    <g class="t5-result" style="--reveal: t5-Der">
      <use href="#t5-paper-tile" transform="translate(178) scale(1.63 .84) rotate(-0.55)"/>
      <text x="178" y="14" fill="#492e1d" stroke="none">Der</text>
    </g>
    <g class="t5-result" style="--reveal: t5-Film">
      <use href="#t5-paper-tile" transform="translate(378) scale(1.96 .84) rotate(0.55)"/>
      <text x="378" y="14" fill="#492e1d" stroke="none">Film</text>
    </g>
    <g class="t5-result" style="--reveal: t5-war">
      <use href="#t5-paper-tile" transform="translate(574) scale(1.55 .84) rotate(-0.55)"/>
      <text x="574" y="14" fill="#492e1d" stroke="none">war</text>
    </g>
    <g class="t5-result" style="--reveal: t5-wirklich">
      <use href="#t5-paper-tile" transform="translate(798) scale(2.52 .84) rotate(0.55)"/>
      <text x="798" y="14" fill="#492e1d" stroke="none">wirklich</text>
    </g>
    <g class="t5-result" style="--reveal: t5-gut">
      <use href="#t5-paper-tile" transform="translate(1026) scale(1.61 .84) rotate(-0.55)"/>
      <text x="1026" y="14" fill="#492e1d" stroke="none">gut</text>
    </g>
  </g>
  <path d="M35 584Q530 580 1160 585" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <g class="t5-note" text-anchor="middle">
    <text class="t5-reading" x="600" y="627">The encoder reads the entire input in both directions.</text>
    <text class="t5-writing" x="600" y="627">Cross-attention lets the decoder refer back to the input.</text>
    <text class="t5-done" x="600" y="627">The encoder reads. The decoder writes.</text>
  </g>
  <rect width="1200" height="650" filter="url(#t5-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`adam`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="adam-notes"
     role="img" aria-labelledby="adam-title adam-description">
  <title id="adam-title">Finding the right step</title>
  <desc id="adam-description">Two weights determine the position on each map. Loss decreases toward the gold star. From identical starting weights, gradient descent zigzags across the valley while Adam adjusts each weight’s step size. In this example Adam gets closer to the minimum after twelve steps.</desc>
  <style>
    .adam-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; }
    .adam-notes .adam-note { font: italic 36px Georgia, serif; }
    /* Each stop is the fraction of total path length reached after another update.
       Keep the two clocks in sync even as the distance per step changes. */
    .adam-gd {
      --pace: linear(0 0% 10%, .194 15.5%, .3535 21%, .4844 26.5%, .5923 32%, .6816 37.5%,
                     .7563 43%, .8179 48.5%, .869 54%, .9112 59.5%, .9466 65%, .9758 70.5%, 1 76% 100%);
    }
    .adam-adaptive {
      --pace: linear(0 0% 10%, .1099 15.5%, .2197 21%, .3241 26.5%, .4233 32%, .511 37.5%,
                     .5898 43%, .6629 48.5%, .733 54%, .8019 59.5%, .8706 65%, .9365 70.5%, 1 76% 100%);
    }
    .adam-trace { animation: adam-reset 19s ease-in-out infinite; }
    .adam-line { stroke-dasharray: 1 2; animation: adam-draw 19s var(--pace) infinite; }
    .adam-tip { stroke-dasharray: .0001 2; stroke-dashoffset: -.9999; animation: adam-move 19s var(--pace) infinite; }
    @keyframes adam-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @keyframes adam-move { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -.9999; } }
    @keyframes adam-reset {
      0%, 100% { opacity: 0; }
      4%, 95% { opacity: 1; }
    }
    .adam-intro { opacity: 0; animation: adam-intro 19s ease-in-out infinite; }
    .adam-caption { animation: adam-caption 19s ease-in-out infinite; }
    @keyframes adam-intro {
      0%, 30%, 100% { opacity: 1; }
      33%, 97% { opacity: 0; }
    }
    @keyframes adam-caption {
      0%, 33%, 97%, 100% { opacity: 0; }
      36%, 94% { opacity: 1; }
    }
    [data-motion="reduced"] .adam-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.adam-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="adam-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="adam-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="adam-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="adam-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="adam-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".082" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="adam-frame" d="M54 101Q277 98 553 101Q577 100 576 123L575 502Q574 524 552 524Q285 526 54 523Q31 524 32 500L33 123Q33 102 54 101Z"/>
    <clipPath id="adam-crop"><use href="#adam-frame"/></clipPath>
    <path id="adam-star" d="M0-29Q5-5 27 0Q5 5 0 29Q-5 5-27 0Q-5-5 0-29Z"
          fill="#ffc545" stroke="#95550e" stroke-width="3.5" stroke-linejoin="round"/>

    <!-- L(x,y) = (x² + 18y²)/2. Rotate the finished drawing, including both
         axes, by 26 degrees. One weight unit is 325 drawing units. -->
    <g id="adam-map">
      <use href="#adam-frame" y="6" fill="#946539" opacity=".22"/>
      <g filter="url(#adam-pencil)">
        <g clip-path="url(#adam-crop)">
          <use href="#adam-frame" fill="#fbe8c7"/>
          <g transform="translate(397 368) rotate(26)" stroke="#678295" stroke-width="2.8" stroke-opacity=".75">
            <ellipse rx="800" ry="188.6" fill="#ebead6"/>
            <ellipse rx="675" ry="159.1" fill="#dee7db"/>
            <ellipse rx="550" ry="129.6" fill="#cedfdc"/>
            <ellipse rx="425" ry="100.2" fill="#bcd6dc"/>
            <ellipse rx="300" ry="70.7" fill="#afcddd"/>
            <ellipse rx="175" ry="41.2" fill="#9dbfd5"/>
          </g>
          <use href="#adam-frame" fill="url(#adam-shade)" opacity=".55"/>
          <use href="#adam-frame" fill="url(#adam-grid)" opacity=".52"/>
        </g>
        <use href="#adam-frame" fill="none" stroke="#956c47" stroke-width="3.5"/>
      </g>
      <circle cx="145" cy="144" r="13" fill="#fff6de" stroke="#573d2c" stroke-width="4"/>
      <circle cx="397" cy="368" r="34" fill="#fff2b0" opacity=".72"/>
      <use href="#adam-star" x="397" y="368"/>
    </g>

    <!-- Twelve full-gradient updates from (-1, -.28), rounded to the closest
         drawing unit. GD learning rate 1.82/18. Adam learning rate .09,
         betas (.9, .999), bias correction and epsilon 1e-8. -->
    <path id="adam-descent" pathLength="1" d="M-325-91L-292 75 -263-61 -236 50 -212-41 -191 34 -171-28 -154 23 -139-19 -125 15 -112-13 -101 10 -90-8"/>
    <path id="adam-steps" pathLength="1" d="M-325-91L-296-62 -267-33 -238-7 -209 16 -181 33 -153 42 -126 46 -100 43 -75 37 -51 28 -29 17 -8 6"/>
  </defs>
  <rect width="1200" height="650" fill="url(#adam-paper)"/>
  <rect width="1200" height="650" fill="url(#adam-grid)"/>
  <g text-anchor="middle">
    <path d="M96 54Q272 48 511 54L505 73Q273 70 91 75Z" fill="#efac85" opacity=".68" filter="url(#adam-pencil)"/>
    <path d="M817 54Q894 48 976 54L970 73Q900 70 812 75Z" fill="#a8c795" opacity=".86" filter="url(#adam-pencil)"/>
    <text x="304" y="67">Gradient descent</text>
    <text x="896" y="67">Adam</text>
  </g>
  <use href="#adam-map"/>
  <use href="#adam-map" x="592"/>
  <g class="adam-trace" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="adam-gd" transform="translate(397 368) rotate(26)" stroke="#b54d29">
      <use href="#adam-descent" class="adam-line" stroke="#fff6dc" stroke-width="13"/>
      <use href="#adam-descent" class="adam-line" stroke-width="7.5"/>
      <use href="#adam-descent" class="adam-tip" stroke="#fff6dc" stroke-width="34"/>
      <use href="#adam-descent" class="adam-tip" stroke-width="24"/>
    </g>
    <g class="adam-adaptive" transform="translate(989 368) rotate(26)" stroke="#346944">
      <use href="#adam-steps" class="adam-line" stroke="#fff6dc" stroke-width="13"/>
      <use href="#adam-steps" class="adam-line" stroke-width="7.5"/>
      <use href="#adam-steps" class="adam-tip" stroke="#fff6dc" stroke-width="34"/>
      <use href="#adam-steps" class="adam-tip" stroke-width="24"/>
    </g>
  </g>
  <g class="adam-note">
    <circle cx="403" cy="561" r="12" fill="#fff6de" stroke="#573d2c" stroke-width="4"/>
    <text x="431" y="573">Start</text>
    <use href="#adam-star" transform="translate(626 561) scale(.75)"/>
    <text x="660" y="573">Lowest loss</text>
    <path d="M35 590Q530 586 1160 591" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
    <text class="adam-intro" x="600" y="631" text-anchor="middle">Both optimizers start with the same two weights.</text>
    <text class="adam-caption" x="600" y="631" text-anchor="middle">Adam adapts the step size for each weight.</text>
  </g>
  <rect width="1200" height="650" filter="url(#adam-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`mixed-precision`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 450" class="mp-notes"
     role="img" aria-labelledby="mp-title mp-description">
  <title id="mp-title">One weight, two versions</title>
  <desc id="mp-description">The model keeps a precise 32-bit weight of 0.750123. A smaller 16-bit copy rounds to 0.75 and goes to the GPU for faster calculations.</desc>
  <style>
    .mp-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .mp-number { font-size: 64px; }
    .mp-note { font: italic 37px Georgia, serif; }

    /* Keep both values visible while the highlight follows the arrows. */
    .mp-detail { animation: mp-detail 12s ease-in-out infinite; }
    .mp-flow { opacity: 0; stroke-dasharray: 1; animation: mp-flow 12s ease-in-out infinite; }
    .mp-send { animation-delay: 2.4s; }
    .mp-light { animation: mp-light 12s ease-in-out infinite; }
    @keyframes mp-detail {
      0%, 40%, 100% { opacity: 0; }
      10%, 29% { opacity: 1; }
    }
    @keyframes mp-flow {
      0%, 26% { opacity: 0; stroke-dashoffset: 1; }
      28% { opacity: 1; }
      39%, 43% { opacity: 1; stroke-dashoffset: 0; }
      48%, 100% { opacity: 0; stroke-dashoffset: 0; }
    }
    @keyframes mp-light {
      0%, 57%, 89%, 100% { opacity: 0; }
      66%, 79% { opacity: 1; }
    }
    [data-motion="reduced"] .mp-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.mp-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="mp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="mp-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="mp-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="mp-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="mp-pencil" x="-4%" y="-8%" width="108%" height="116%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="mp-tile" d="M-59-47Q-9-49 61-47Q75-47 75-31L74 32Q74 47 59 47Q-4 49-60 47Q-75 47-75 30L-75-32Q-75-47-59-47Z" vector-effect="non-scaling-stroke"/>
    <g id="mp-card" filter="url(#mp-pencil)">
      <use href="#mp-tile" y="6" fill="#946539" opacity=".24" stroke="none"/>
      <use href="#mp-tile" stroke-width="1.7"/>
      <use href="#mp-tile" fill="url(#mp-shade)" stroke="none"/>
    </g>
    <g id="mp-pins" stroke="#795333" stroke-width="3" fill="#f3bd64">
      <rect x="-112" y="-10" width="36" height="20" rx="5"/>
      <rect x="76" y="-10" width="36" height="20" rx="5"/>
    </g>
    <g id="mp-cores" stroke-width="3">
      <rect x="-58" y="-15" width="31" height="31" rx="6"/>
      <rect x="-15" y="-15" width="31" height="31" rx="6"/>
      <rect x="28" y="-15" width="31" height="31" rx="6"/>
    </g>
    <path id="mp-round" pathLength="1" d="M465 217Q504 214 540 216L520 199M540 216L518 234"/>
    <path id="mp-calculate" pathLength="1" d="M790 217Q847 214 909 216L888 198M909 216L888 234"/>
  </defs>
  <rect width="1200" height="450" fill="url(#mp-paper)"/>
  <rect width="1200" height="450" fill="url(#mp-grid)"/>

  <text x="244" y="99" fill="#304e6c">32-bit weight</text>
  <text x="663" y="99" fill="#365d3a">16-bit copy</text>
  <g transform="translate(244 216) rotate(-.6)">
    <use href="#mp-card" transform="scale(2.64 1.5)" fill="#b9d8e6" stroke="#416789"/>
    <path class="mp-detail" d="M-1-18Q75-26 155-19L152 31Q68 27-4 32Z" fill="#ffdf91" filter="url(#mp-pencil)"/>
    <text class="mp-number" y="21">0.750123</text>
  </g>
  <g transform="translate(663 216)">
    <use href="#mp-card" transform="scale(1.32 1.5)" fill="#c6ddb6" stroke="#50784f"/>
    <text class="mp-number" y="21">0.75</text>
  </g>
  <g fill="none" stroke="#795333" stroke-linecap="round" stroke-linejoin="round" stroke-width="6">
    <use href="#mp-round"/>
    <use href="#mp-calculate"/>
    <g stroke="#e69817" stroke-width="9">
      <use href="#mp-round" class="mp-flow"/>
      <use href="#mp-calculate" class="mp-flow mp-send"/>
    </g>
  </g>

  <g transform="translate(1045 193)">
    <g filter="url(#mp-pencil)">
      <use href="#mp-pins" y="-89"/><use href="#mp-pins" y="-54"/>
      <use href="#mp-pins" y="-18"/><use href="#mp-pins" y="18"/>
      <use href="#mp-pins" y="54"/><use href="#mp-pins" y="89"/>
      <rect x="-89" y="-117" width="178" height="249" rx="22" fill="#946539" opacity=".36"/>
      <rect x="-89" y="-125" width="178" height="249" rx="22" fill="#a0bcb1" stroke="#3b584e" stroke-width="5"/>
      <rect x="-89" y="-125" width="178" height="249" rx="22" fill="url(#mp-shade)"/>
      <rect x="-71" y="-99" width="142" height="198" rx="14" fill="#455961" stroke="#29393d" stroke-width="4"/>
      <g fill="#809ba0" stroke="#263c40">
        <use href="#mp-cores" y="-63"/><use href="#mp-cores" y="63"/>
      </g>
      <g class="mp-light" fill="#ffda79" stroke="#a26d26">
        <use href="#mp-cores" y="-63"/><use href="#mp-cores" y="63"/>
      </g>
    </g>
    <text fill="#fff3d4" y="14">GPU</text>
  </g>
  <path d="M35 360Q530 356 1160 361" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <text class="mp-note" x="577" y="416">Keep small changes in 32-bit. Use 16-bit for speed.</text>
  <rect width="1200" height="450" filter="url(#mp-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`decoder-scaling`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="ds-notes"
     role="img" aria-labelledby="ds-title ds-description">
  <title id="ds-title">Scaling a Transformer decoder</title>
  <desc id="ds-description">Four decoder stacks grow taller and wider. Each blue block represents six layers. From left to right, the decoders have 12, 24, 36 and 48 layers, with 117 million, 345 million, 762 million and 1.5 billion parameters.</desc>
  <style>
    .ds-notes { display: block; width: 100%; fill: #492e1d; font: bold 48px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .ds-notes .ds-unit { font-size: 40px; }
    .ds-notes .ds-note { font: italic 35px Georgia, serif; }

    /* Give each stack three seconds. All layers share a clock so they
       stay in place together during the final hold and fade. */
    .ds-build {
      animation: ds-layer 17s linear(0 0% var(--at), .8 calc(var(--at) + 1.6%), 1 calc(var(--at) + 2.5%) 100%) infinite;
    }
    .ds-mark { animation-name: ds-highlight; }
    .ds-stacks { animation: ds-reset 17s ease-in-out infinite; }
    @keyframes ds-layer {
      from { opacity: .14; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes ds-highlight {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    @keyframes ds-reset {
      0%, 100% { opacity: 0; }
      3%, 96% { opacity: 1; }
    }
    [data-motion="reduced"] .ds-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.ds-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="ds-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="ds-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="ds-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="ds-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="ds-pencil" x="-4%" y="-12%" width="108%" height="132%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="ds-box" vector-effect="non-scaling-stroke"
          d="M-112-20Q-21-22 113-20Q125-20 125-10L124 11Q124 20 112 20Q11 22-114 20Q-125 20-125 10L-125-10Q-125-20-112-20Z"/>
    <g id="ds-layer" filter="url(#ds-pencil)">
      <use href="#ds-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#ds-box" fill="#bad7e6" stroke="#426988" stroke-width="1.6"/>
      <use href="#ds-box" fill="url(#ds-shade)"/>
    </g>
    <path id="ds-gold" filter="url(#ds-pencil)" fill="#ffcf70"
          d="M-91-11Q-14-17 92-12L85-1 94 11Q17 8-94 15L-87 3Z"/>
  </defs>

  <rect width="1200" height="650" fill="url(#ds-paper)"/>
  <rect width="1200" height="650" fill="url(#ds-grid)"/>

  <!-- Widths follow the paper's hidden dimensions (768, 1024, 1280, 1600).
       One block per six decoder layers keeps the comparison legible on a phone. -->
  <g class="ds-stacks">
    <g transform="translate(124 413) scale(.66 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 2%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 8%" y="-52"/>
    </g>
    <g transform="translate(354 413) scale(.88 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 18%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 21.5%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 25%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 28.5%" y="-156"/>
    </g>
    <g transform="translate(639 413) scale(1.1 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 35%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 37.5%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 40%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 42.5%" y="-156"/>
      <use href="#ds-layer" class="ds-build" style="--at: 45%" y="-208"/>
      <use href="#ds-layer" class="ds-build" style="--at: 47.5%" y="-260"/>
    </g>
    <g transform="translate(986 413) scale(1.375 1)">
      <use href="#ds-layer" class="ds-build" style="--at: 53%"/>
      <use href="#ds-layer" class="ds-build" style="--at: 55%" y="-52"/>
      <use href="#ds-layer" class="ds-build" style="--at: 57%" y="-104"/>
      <use href="#ds-layer" class="ds-build" style="--at: 59%" y="-156"/>
      <use href="#ds-layer" class="ds-build" style="--at: 61%" y="-208"/>
      <use href="#ds-layer" class="ds-build" style="--at: 63%" y="-260"/>
      <use href="#ds-layer" class="ds-build" style="--at: 65%" y="-312"/>
      <use href="#ds-layer" class="ds-build" style="--at: 67%" y="-364"/>
    </g>
    <g transform="translate(124 488) rotate(-1)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 12%"/></g>
    <g transform="translate(354 488) rotate(.6)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 31%"/></g>
    <g transform="translate(639 488) rotate(-.8)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 50%"/></g>
    <g transform="translate(986 488) rotate(.4)"><use href="#ds-gold" class="ds-build ds-mark" style="--at: 69%"/></g>
  </g>
  <g transform="translate(0 496)">
    <text x="124">117M</text><text x="354">345M</text>
    <text x="639">762M</text><text x="986">1.5B</text>
  </g>
  <text class="ds-unit" x="600" y="556">Parameters</text>
  <path d="M35 584Q530 580 1160 585" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10" fill="none"/>
  <text class="ds-note" x="600" y="627">More layers and wider layers mean more parameters.</text>
  <rect width="1200" height="650" filter="url(#ds-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`gpt2-decoder`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="g2-notes"
     role="img" aria-labelledby="g2-title g2-description">
  <title id="g2-title">One GPT-2 decoder, three tasks</title>
  <desc id="g2-description">Illustrative completions from the same model. It continues “The sun disappeared behind” with “the mountains.” A question about the capital of France prompts “Paris.” A snow report followed by “TL;DR:” prompts the summary “Snow closed the schools.” No extra training occurs between examples.</desc>
  <style>
    .g2-notes { display: block; width: 100%; fill: #492e1d; font: bold 43px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .g2-notes .g2-note { font: italic 35px Georgia, serif; }
    .g2-notes .g2-cue { fill: #613f79; }
    .g2-notes .g2-model { font-size: 51px; fill: #264964; }

    /* Each prompt has seven seconds. Only the examples change. */
    .g2-story { --offset: 0s; opacity: 0; }
    .g2-question { --offset: -14s; opacity: 0; }
    .g2-summary { --offset: -7s; }
    .g2-example { animation: g2-example 21s ease-in-out var(--offset) infinite; }
    @keyframes g2-example {
      0%, 33.333%, 100% { opacity: 0; }
      2%, 31.333% { opacity: 1; }
    }
    /* The final prompt gets extra reading time before the first word. */
    .g2-word { animation: g2-word 21s ease-out calc(var(--offset) + var(--wait)) infinite backwards; }
    @keyframes g2-word {
      0%, 11% { opacity: 0; transform: translateY(-13px); }
      13%, 40% { opacity: 1; transform: translateY(0); }
      42%, 100% { opacity: 0; transform: translateY(0); }
    }
    [data-motion="reduced"] .g2-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.g2-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="g2-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="g2-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="g2-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="g2-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="g2-pencil" x="-4%" y="-10%" width="108%" height="124%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="g2-prompt" d="M96 84Q565 80 1106 84Q1126 85 1125 105L1124 202Q1125 222 1103 222Q605 225 96 222Q75 222 75 202L74 104Q75 84 96 84Z"/>
    <path id="g2-highlight" d="M-50-19Q-2-22 49-20L46-2 50 19Q4 16-49 21L-46 5Z" fill="#e1c8f2"/>
    <path id="g2-tile" vector-effect="non-scaling-stroke"
          d="M-40-42Q-4-44 39-42Q50-42 50-28L49 29Q49 42 39 42Q-5 44-39 42Q-50 42-50 28L-50-29Q-50-42-40-42Z"/>
    <g id="g2-gold" filter="url(#g2-pencil)">
      <use href="#g2-tile" y="6" fill="#a07041" opacity=".22"/>
      <use href="#g2-tile" fill="#ffd373" stroke="#a9651c" stroke-width="1.8"/>
      <use href="#g2-tile" fill="url(#g2-shade)"/>
    </g>
    <path id="g2-box" d="M-190-37Q-24-40 190-37Q205-37 205-22L204 22Q204 37 189 37Q18 40-190 37Q-205 37-205 22L-205-22Q-205-36-190-37Z"/>
    <g id="g2-layer">
      <use href="#g2-box" y="5" fill="#796043" opacity=".23"/>
      <use href="#g2-box" fill="#bad7e6" stroke="#426988" stroke-width="3.5"/>
      <use href="#g2-box" fill="url(#g2-shade)"/>
    </g>
    <path id="g2-down" d="M0 0L1 34M-12 22L1 35 14 22" fill="none" stroke="#426988" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#g2-paper)"/>
  <rect width="1200" height="650" fill="url(#g2-grid)"/>
  <g filter="url(#g2-pencil)">
    <path d="M343 43Q556 37 856 42L850 51 859 61Q572 58 342 64L349 52Z" fill="#f3b07b"/>
    <use href="#g2-prompt" y="6" fill="#a07041" opacity=".22"/>
    <use href="#g2-prompt" fill="#fff3d9" stroke="#875832" stroke-width="3"/>
    <use href="#g2-down" x="600" y="236"/>
    <use href="#g2-layer" transform="translate(600 323) rotate(-.6)"/>
    <use href="#g2-layer" transform="translate(600 349) rotate(.5)"/>
    <use href="#g2-layer" transform="translate(600 375) rotate(-.25)"/>
    <use href="#g2-down" x="600" y="427"/>
  </g>
  <text class="g2-model" x="600" y="393">GPT-2</text>

  <g class="g2-example g2-story">
    <text x="600" y="55">Text generation</text>
    <text x="600" y="168">The sun disappeared behind</text>
    <g transform="translate(0 523)">
      <g class="g2-word" style="--wait: 0s">
        <use href="#g2-gold" transform="translate(442) scale(1.42 1) rotate(-.6)"/>
        <text x="442" y="14">the</text>
      </g>
      <g class="g2-word" style="--wait: .8s">
        <use href="#g2-gold" transform="translate(679) scale(3 1) rotate(.4)"/>
        <text x="679" y="14">mountains.</text>
      </g>
    </g>
  </g>

  <g class="g2-example g2-question">
    <text x="600" y="55">Question answering</text>
    <use href="#g2-highlight" transform="translate(217 128) scale(.8 1.18)"/>
    <use href="#g2-highlight" transform="translate(600 184) scale(.8 1.18)"/>
    <text class="g2-cue" x="217" y="141">Q:</text>
    <text x="638" y="141">What is the capital of France?</text>
    <text class="g2-cue" x="600" y="198">A:</text>
    <g transform="translate(600 523)">
      <g class="g2-word" style="--wait: .4s">
        <use href="#g2-gold" transform="scale(1.96 1) rotate(-.4)"/>
        <text y="14">Paris.</text>
      </g>
    </g>
  </g>

  <g class="g2-example g2-summary">
    <text x="600" y="55">Summarization</text>
    <text x="600" y="141">Heavy snow fell overnight.</text>
    <text x="499" y="198">All schools in town were closed.</text>
    <use href="#g2-highlight" transform="translate(971 184) scale(1.84 1.18)"/>
    <text class="g2-cue" x="971" y="198">TL;DR:</text>
    <g transform="translate(0 523)">
      <g class="g2-word" style="--wait: .7s">
        <use href="#g2-gold" transform="translate(290) scale(1.86 1) rotate(-.6)"/>
        <text x="290" y="14">Snow</text>
      </g>
      <g class="g2-word" style="--wait: 1.3s">
        <use href="#g2-gold" transform="translate(499) scale(2 1) rotate(.5)"/>
        <text x="499" y="14">closed</text>
      </g>
      <g class="g2-word" style="--wait: 1.9s">
        <use href="#g2-gold" transform="translate(686) scale(1.42 1) rotate(-.4)"/>
        <text x="686" y="14">the</text>
      </g>
      <g class="g2-word" style="--wait: 2.5s">
        <use href="#g2-gold" transform="translate(889) scale(2.32 1) rotate(.55)"/>
        <text x="889" y="14">schools.</text>
      </g>
    </g>
  </g>
  <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  <text class="g2-note" x="600" y="630">One model, many tasks. No additional training.</text>
  <rect width="1200" height="650" filter="url(#g2-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`transfer-learning`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="ft-notes"
     role="img" aria-labelledby="ft-title ft-description">
  <title id="ft-title">One pretrained model, three specializations</title>
  <desc id="ft-description">Three copies of the same pretrained model are fine-tuned separately. Medical texts train the medical model, legal documents train the legal model, and financial reports train the finance model. The original model stays unchanged.</desc>
  <style>
    .ft-notes { display: block; width: 100%; fill: #492e1d; font: bold 39px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .ft-notes .ft-note { font: italic 35px Georgia, serif; }
    .ft-notes .ft-source { font-size: 44px; fill: #264964; }
    .ft-notes .ft-data { font-size: 36px; }

    /* Copies move from behind the original to their own columns before the
       documents appear. The original remains stationary throughout. */
    .ft-branches { animation: ft-branches 18s ease-in-out infinite; }
    .ft-copy { animation: ft-copy 18s ease-in-out infinite; }
    .ft-data { animation: ft-data 18s ease-in-out infinite; }
    @keyframes ft-branches {
      0%, 4%, 98%, 100% { opacity: 0; }
      12%, 94% { opacity: 1; }
    }
    @keyframes ft-copy {
      0%, 5% { transform: translate(var(--from), -430px); opacity: 0; }
      10% { opacity: 1; }
      20%, 94% { transform: translate(0, 0); opacity: 1; }
      98%, 100% { transform: translate(0, 0); opacity: 0; }
    }
    @keyframes ft-data {
      0%, 20%, 98%, 100% { opacity: 0; transform: translateY(-12px); }
      26%, 94% { opacity: 1; transform: translateY(0); }
    }

    /* A gold pulse travels down each stack, leaving its domain color behind. */
    .ft-medicine { --from: 390px; --delay: 0s; --start: 36%; --paper: #c2dcb2; --edge: #52754e; --ink: #315736; }
    .ft-law { --from: 0px; --delay: 2s; --start: 47.11%; --paper: #d7c3e8; --edge: #76548e; --ink: #55386b; }
    .ft-finance { --from: -390px; --delay: 4s; --start: 58.22%; --paper: #f3b99e; --edge: #a65e41; --ink: #773c29; }
    .ft-copy { --change: linear(0 0% var(--start), 1 calc(var(--start) + 8%) 100%); }
    .ft-tint { fill: var(--paper); stroke: var(--edge); animation: ft-tint 18s var(--change) infinite; }
    .ft-signal { opacity: 0; fill: #ffd477; stroke: none; animation: ft-signal 18s ease-in-out calc(var(--delay) + var(--layer)) infinite; }
    .ft-plain { opacity: 0; fill: #264964; animation: ft-plain 18s var(--change) infinite; }
    .ft-specialist { fill: var(--ink); animation: ft-specialist 18s var(--change) infinite; }
    @keyframes ft-tint {
      from { fill: #bad7e6; stroke: #426988; }
      to { fill: var(--paper); stroke: var(--edge); }
    }
    @keyframes ft-signal {
      0%, 32%, 39%, 100% { opacity: 0; }
      35% { opacity: .95; }
    }
    @keyframes ft-plain {
      0% { opacity: 1; }
      40%, 100% { opacity: 0; }
    }
    @keyframes ft-specialist {
      0%, 40% { opacity: 0; }
      80%, 100% { opacity: 1; }
    }
    [data-motion="reduced"] .ft-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.ft-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="ft-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="ft-shade" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".34"/>
    </pattern>
    <radialGradient id="ft-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="ft-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="ft-pencil" x="-4%" y="-12%" width="108%" height="128%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="ft-box" d="M-151-35Q-8-38 151-35Q169-35 169-17L168 17Q168 35 151 35Q13 38-151 35Q-169 35-169 17L-169-17Q-169-34-151-35Z"/>
    <g id="ft-layer">
      <use href="#ft-box" stroke-width="3.5"/>
      <use href="#ft-box" stroke="none" fill="url(#ft-shade)"/>
    </g>
    <g id="ft-stack" filter="url(#ft-pencil)">
      <use href="#ft-box" y="6" fill="#796043" stroke="none" opacity=".23"/>
      <use href="#ft-layer" transform="translate(0 -46) rotate(-.5)"/>
      <use href="#ft-layer" transform="translate(0 -23) rotate(.4)"/>
      <use href="#ft-layer"/>
    </g>
    <path id="ft-sheet" d="M-46-53Q-9-55 21-53L47-29 46 53Q-6 55-46 53Z" stroke-width="3" stroke-linejoin="round"/>
    <g id="ft-docs" stroke="#895f3d" stroke-linejoin="round" stroke-linecap="round">
      <use href="#ft-sheet" transform="translate(-12 1) rotate(-10)" fill="#edd3a9"/>
      <use href="#ft-sheet" transform="translate(12 1) rotate(9)" fill="#f3dfb9"/>
      <use href="#ft-sheet" fill="#fff5df"/>
      <path d="M21-53L20-28 47-29Z" stroke-width="3" fill="#f4d28e"/>
      <path d="M-29 25L29 24M-29 38L17 37" fill="none" stroke="#a27e5c" stroke-width="4"/>
    </g>
    <path id="ft-down" d="M0 0L1 36M-11 24L1 36 13 24" fill="none" stroke="#986a39" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </defs>

  <rect width="1200" height="650" fill="url(#ft-paper)"/>
  <rect width="1200" height="650" fill="url(#ft-grid)"/>
  <g class="ft-branches" stroke="#426988" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path d="M600 134V198L588 186M600 198L612 186"/>
    <path d="M600 143Q600 162 577 162L236 163Q210 163 210 184V198L198 186M210 198L222 186"/>
    <path d="M600 143Q600 162 623 162L965 163Q990 163 990 184V198L978 186M990 198L1002 186"/>
  </g>

  <g class="ft-data">
    <g transform="translate(210 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <path d="M-10-37H8V-22H24V-4H8V12H-10V-4H-26V-22H-10Z" fill="#99c28c" stroke="#426a42" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
    <g transform="translate(600 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <g fill="#d7bdeb" stroke="#674785" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M0-38V12M-14 12H14M-24-29H24M-31-7L-21-29-11-7M11-7L21-29 31-7" fill="none"/>
        <path d="M-34-7H-8Q-21 13-34-7ZM8-7H34Q21 13 8-7Z"/>
      </g>
    </g>
    <g transform="translate(990 270)" filter="url(#ft-pencil)">
      <use href="#ft-docs"/>
      <g fill="#edaa83" stroke="#9d512d" stroke-width="3" stroke-linejoin="round">
        <path d="M-29 12V-5H-17V12ZM-8 12V-17H4V12ZM13 12V-30H25V12Z"/>
      </g>
    </g>
    <text x="210" y="375">Medical texts</text>
    <text x="600" y="375">Legal documents</text>
    <text x="990" y="375">Financial reports</text>
    <use href="#ft-down" x="210" y="392"/>
    <use href="#ft-down" x="600" y="392"/>
    <use href="#ft-down" x="990" y="392"/>
  </g>

  <g class="ft-medicine" transform="translate(210 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Medical model</text>
    </g>
  </g>
  <g class="ft-law" transform="translate(600 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Legal model</text>
    </g>
  </g>
  <g class="ft-finance" transform="translate(990 525)">
    <g class="ft-copy">
      <use href="#ft-stack" class="ft-tint"/>
      <use href="#ft-box" class="ft-signal" style="--layer: 0s" y="-46"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .3s" y="-23"/>
      <use href="#ft-box" class="ft-signal" style="--layer: .6s"/>
      <text class="ft-plain" y="13">Copy</text>
      <text class="ft-specialist" y="13">Finance model</text>
    </g>
  </g>
  <use href="#ft-stack" transform="translate(600 95) scale(1.38 1)" fill="#bad7e6" stroke="#426988"/>
  <text class="ft-source" x="600" y="110">Pretrained model</text>
  <path d="M35 588Q530 584 1160 589" fill="none" stroke="#a5774c" stroke-width="2" stroke-dasharray="9 10"/>
  <text class="ft-note" x="588" y="630">One pretrained model can be adapted to different domains.</text>
  <rect width="1200" height="650" filter="url(#ft-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`],[`subword-tokenization`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" class="sw-notes"
     role="img" aria-labelledby="sw-title sw-description">
  <title id="sw-title">New word, familiar pieces</title>
  <desc id="sw-description">One possible tokenization splits “replay” into “re” and “play”, and “playing” into “play” and “ing”. Arrows show how the same three tokens can represent “replaying”.</desc>
  <style>
    .sw-notes { display: block; width: 100%; fill: #492e1d; font: bold 62px 'Fraunces', Georgia, serif; text-anchor: middle; }
    .sw-notes .sw-heading { font-size: 46px; }
    .sw-notes .sw-caption { font: italic 46px Georgia, serif; }
    .sw-re { color: #b7d8ee; fill: #264964; }
    .sw-play { color: #ffd475; fill: #704012; }
    .sw-ing { color: #c3dfab; fill: #315736; }
    .sw-whole { color: #fff3d9; opacity: 0; }
    .sw-notes .sw-letters { transform: translateX(0); }

    /* The letters stay on the page as the paper behind them separates. */
    .sw-examples { animation: sw-lift 14s ease-in-out infinite; }
    .sw-examples .sw-whole { animation: sw-whole 14s ease-in-out infinite; }
    .sw-examples .sw-letters { animation: sw-split 14s ease-in-out infinite; }
    .sw-examples .sw-piece { animation: sw-color 14s ease-in-out infinite; }
    .sw-rays { opacity: 0; animation: sw-rays 14s ease-in-out infinite; }
    @keyframes sw-lift {
      0%, 28%, 100% { transform: translateY(139px); }
      39%, 90% { transform: translateY(0); }
    }
    @keyframes sw-whole {
      0%, 12%, 99%, 100% { opacity: 1; }
      16%, 95% { opacity: 0; }
    }
    @keyframes sw-split {
      0%, 12%, 99%, 100% { transform: translateX(var(--join)); fill: #492e1d; }
      20%, 92% { transform: translateX(0); fill: inherit; }
    }
    @keyframes sw-color {
      0%, 14%, 96%, 100% { opacity: 0; }
      20%, 92% { opacity: 1; }
    }
    @keyframes sw-rays {
      0%, 20%, 33%, 100% { opacity: 0; }
      23%, 30% { opacity: 1; }
    }

    /* Read the new word first, then trace its pieces back to the examples. */
    .sw-result { animation: sw-result 14s ease-in-out infinite; }
    .sw-result .sw-whole { animation: sw-new 14s ease-in-out infinite; }
    .sw-result .sw-letters { animation: sw-open 14s ease-in-out infinite; }
    .sw-result .sw-piece { animation: sw-match 14s var(--timing) infinite; }
    .sw-arrow { stroke-dasharray: 1; animation: sw-draw 14s var(--trace) infinite; }
    .sw-caption { animation: sw-caption 14s ease-in-out infinite; }
    .sw-re { --start: 49%; }
    .sw-play { --start: 54%; }
    .sw-ing { --start: 59%; }
    .sw-result .sw-re, .sw-result .sw-play, .sw-result .sw-ing {
      --trace: linear(0 0% var(--start), 1 calc(var(--start) + 7%) 100%);
      --timing: linear(0 0% calc(var(--start) + 6%), 1 calc(var(--start) + 10%) 100%);
    }
    @keyframes sw-result {
      0%, 36%, 94%, 100% { opacity: 0; }
      41%, 89% { opacity: 1; }
    }
    @keyframes sw-new {
      0%, 49%, 100% { opacity: 1; }
      53%, 94% { opacity: 0; }
    }
    @keyframes sw-open {
      0%, 49%, 100% { transform: translateX(var(--join)); fill: #492e1d; }
      56%, 94% { transform: translateX(0); fill: inherit; }
    }
    @keyframes sw-match { from { opacity: 0; } to { opacity: 1; } }
    @keyframes sw-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @keyframes sw-caption {
      0%, 68%, 100% { opacity: 0; }
      73%, 94% { opacity: 1; }
    }
    [data-motion="reduced"] .sw-notes * { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      svg.sw-notes:root * { animation: none; }
    }
  </style>
  <defs>
    <pattern id="sw-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#be8b59" stroke-opacity=".33" stroke-width="2"/>
    </pattern>
    <pattern id="sw-hatch" width="19" height="24" patternTransform="rotate(39)" patternUnits="userSpaceOnUse">
      <path d="M1 0L2 24M7 2L6 21M13 0V17M17 0L16 24" stroke="#fff9e4" stroke-width="2" opacity=".36"/>
    </pattern>
    <radialGradient id="sw-paper" r=".72">
      <stop stop-color="#fff5df"/><stop offset="1" stop-color="#f8dfb7"/>
    </radialGradient>
    <filter id="sw-grain" color-interpolation-filters="sRGB">
      <feTurbulence baseFrequency=".48" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="sw-pencil" x="-8%" y="-15%" width="116%" height="130%">
      <feTurbulence baseFrequency=".092" numOctaves="3" result="tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="tooth" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <path id="sw-face" d="M-83-54Q6-57 83-54Q100-54 100-36L99 37Q100 54 83 54Q3 56-84 54Q-99 54-100 36L-99-37Q-99-54-83-54Z"/>
    <g id="sw-tile" filter="url(#sw-pencil)">
      <use href="#sw-face" y="12" fill="#9e653c" opacity=".21"/>
      <use href="#sw-face" y="7" fill="#d2a56d" stroke="#79502e" stroke-width="3"/>
      <use href="#sw-face" fill="currentColor" stroke="#704427" stroke-width="3"/>
      <use href="#sw-face" fill="url(#sw-hatch)"/>
      <path d="M-90-22Q-91-43-79-44Q-16-47 70-45" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity=".76"/>
    </g>
    <g id="sw-glint" fill="none" stroke="#bf761e" stroke-width="7" stroke-linecap="round">
      <path d="M-35-15L-47-33M0-21L2-49M35-14L51-32"/>
    </g>
  </defs>
  <rect width="1200" height="650" fill="url(#sw-paper)"/>
  <rect width="1200" height="650" fill="url(#sw-grid)"/>
  <g class="sw-examples">
    <path fill="#f3b07b" filter="url(#sw-pencil)" d="M413 58Q603 48 790 53L779 64 791 73Q581 69 407 78L419 67Z"/>
    <text class="sw-heading" x="600" y="68">Familiar words</text>
    <g transform="translate(0 176)">
      <g class="sw-whole">
        <use href="#sw-tile" transform="translate(300) scale(1.58 1)"/>
        <use href="#sw-tile" transform="translate(900) scale(1.72 1)"/>
      </g>
      <g class="sw-re" transform="translate(174)" style="--join:65px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.79 1) rotate(-1)"/>
        <text class="sw-letters" y="19" textLength="62" lengthAdjust="spacingAndGlyphs">re</text>
      </g>
      <g class="sw-play" transform="translate(388)" style="--join:-57px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
        <use class="sw-rays" href="#sw-glint" transform="translate(-65 -64) rotate(-20)"/>
      </g>
      <g class="sw-play" transform="translate(790)" style="--join:66px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1) rotate(.6)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
        <use class="sw-rays" href="#sw-glint" transform="translate(76 -64) rotate(20)"/>
      </g>
      <g class="sw-ing" transform="translate(1022)" style="--join:-61px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.91 1) rotate(-1)"/>
        <text class="sw-letters" y="19" textLength="88" lengthAdjust="spacingAndGlyphs">ing</text>
      </g>
    </g>
  </g>
  <g class="sw-result">
    <g stroke-width="7" stroke-linejoin="round" stroke-linecap="round" filter="url(#sw-pencil)">
      <g class="sw-re" stroke="#416e91">
        <path class="sw-arrow" fill="none" pathLength="1" d="M174 262Q186 330 351 373L324 377 351 373 335 348"/>
      </g>
      <g class="sw-play" stroke="#b57321">
        <path class="sw-arrow" fill="none" pathLength="1" d="M388 262C410 312 537 288 585 369L562 358"/>
        <path class="sw-arrow" fill="none" pathLength="1" d="M790 262C757 310 631 289 585 369L610 358"/>
      </g>
      <g class="sw-ing" stroke="#517b46">
        <path class="sw-arrow" fill="none" pathLength="1" d="M1022 262Q1001 336 832 373L850 348 832 373 861 377"/>
      </g>
    </g>
    <g transform="translate(0 450)">
      <use class="sw-whole" href="#sw-tile" transform="translate(600) scale(2.04 1)"/>
      <g class="sw-re" transform="translate(371)" style="--join:124px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.79 1) rotate(-.8)"/>
        <text class="sw-letters" y="19" textLength="62" lengthAdjust="spacingAndGlyphs">re</text>
      </g>
      <g class="sw-play" transform="translate(585)" style="--join:2px">
        <use class="sw-piece" href="#sw-tile" transform="scale(1.15 1)"/>
        <text class="sw-letters" y="19" textLength="122" lengthAdjust="spacingAndGlyphs">play</text>
      </g>
      <g class="sw-ing" transform="translate(811)" style="--join:-119px">
        <use class="sw-piece" href="#sw-tile" transform="scale(.91 1) rotate(.8)"/>
        <text class="sw-letters" y="19" textLength="88" lengthAdjust="spacingAndGlyphs">ing</text>
      </g>
    </g>
    <g class="sw-caption">
      <text x="600" y="599">New word, familiar pieces.</text>
      <path fill="none" stroke="#be782c" stroke-width="5" stroke-linecap="round" filter="url(#sw-pencil)" d="M568 614Q718 606 855 611L804 616"/>
    </g>
  </g>
  <rect width="1200" height="650" filter="url(#sw-grain)" opacity=".23" style="mix-blend-mode:multiply"/>
</svg>
`]]),dh=`There is no card for this one. It belongs to the years after your bedroom.`,fh=`You have not seen this in any paper. It is your lab’s own idea.`;function ph(e){let t=G(`div`,{className:`research-lesson`});t.innerHTML=e;let n=G(`button`,{type:`button`,ariaLabel:`Pause diagram`},K(`pause`));return n.onclick=()=>{let e=t.classList.toggle(`paused`);n.ariaLabel=e?`Resume diagram`:`Pause diagram`,n.replaceChildren(K(e?`play`:`pause`))},t.append(n),t}function mh(e){let t=W(`#reader`),n=W(`#paper`);function r(n,...r){t.replaceChildren(G(`header`,{},G(`h2`,{id:`reader-title`},n),G(`button`,{type:`button`,className:`close`,ariaLabel:`Close`,onclick:i},`×`)),...r),t.scrollTop=0,t.open?t.querySelector(`button`).focus():(t.showModal(),e.onOpen())}function i(){t.close(),e.onClose()}t.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),i())});let a=(e,t=null)=>G(`a`,{href:C[e].url,target:`_blank`,rel:`noopener noreferrer`,onclick:t},`Read paper ↗`),o=e=>`${C[e].authors}, ${C[e].year}. ${C[e].venue}`;function s(e,t){let n=dt(e,t);return n===null?[]:[G(`p`,{className:`confirmed`},`Independent discovery confirmed. You got there on ${J(n)}.`)]}function c(e,{cardId:t}){return t===null?[G(`p`,{},dh)]:e.owned.includes(t)?[]:[G(`p`,{},F(t).role===`architecture`?`Do two of your cards remind you of this? Try them together at the research desk.`:U(e).includes(t)?`You can investigate ideas like this one at the research desk.`:`Your lab is not ready for this yet. ${S[t].needs.hint}`)]}function l(t){let n=e.state(),[i]=t.reading??[],s=!!i&&!ct(n,i.paper),c=n.acquired[t.id],l=uh.get(t.id),d=s?t.earlySummary??(l?t.summary:t.info):t.summary,f=n.learned.includes(t.id)?h.filter(e=>e.output===t.id):[];r(t.label,...t.subtitle?[G(`p`,{className:`dateline`},t.subtitle)]:[],...l?[ph(l)]:[],...(d??t.info).split(`

`).map(e=>G(`p`,{},e)),...s?[G(`p`,{className:`confirmed`},fh)]:[],...l?[]:[G(`h3`,{},`In the game`),...t.gameNote&&!s?[G(`p`,{},t.gameNote)]:[],G(`p`,{},t.hint),eu([[`Type`,`${hc[t.category]}, ${el(t)}, ${t.tier}`],...t.upgrade?[ol(t.upgrade)]:[],...t.available?[[`Released in the game`,J(O(t.available))]]:[],...c===void 0?[]:[[`Yours since`,J(c)]],...n.claimed.includes(t.id)?[[`Round`,`Completed`]]:[],...nu(n,t.id)])],...f.length?[G(`h3`,{},`Learned recipe`),...f.map(e=>G(`p`,{},G(`b`,{},e.inputs.map(e=>F(e).label).join(` + `)))),G(`p`,{},f[0].explanation)]:[],...(t.reading??[]).filter(e=>ct(n,e.paper)).map(({paper:e,locator:t})=>G(`section`,{className:`citation`},G(`h3`,{},e===i.paper?`Main reference`:`Related reading`),G(`p`,{},G(`cite`,{},C[e].title)),G(`p`,{},o(e)),G(`p`,{},t),G(`p`,{className:`links`},G(`button`,{type:`button`,onclick:()=>u(e)},`About this paper`),a(e)))))}function u(t){let n=e.state(),i=lt(n).find(e=>e.paper===t),u=ft(n,t);r(C[t].title,G(`p`,{},o(t)),...i?[G(`p`,{},i.summary),G(`p`,{},i.context),G(`p`,{},`Published ${J(O(i.published))} by ${i.institution}.`),...s(n,i),...c(n,i)]:[],G(`p`,{className:`links`},a(t)),...i?.cardId===null?[]:[G(`h3`,{},`Your cards that use it`),u.length?G(`p`,{className:`links`},...u.map(e=>G(`button`,{type:`button`,onclick:()=>l(e)},e.label))):G(`p`,{},`None yet.`)])}return{isOpen:()=>t.open,readCard:l,readModel:function(t){let n=e.state().results[t];r(n.name,eu([[`Type`,n.model],[`Singularity Index`,String(n.score)],...H(t)?[[`Variant`,H(t)]]:[],...fe(t)?[[`Client pay`,`+${gc}`]]:[]]),G(`h3`,{},`Trained with`),G(`p`,{className:`links`},...pe(t).map(F).map(e=>G(`button`,{type:`button`,onclick:()=>l(e)},e.label))))},readPaper:u,refreshPaper:function(){let t=e.state(),r=ut(t);if(n.hidden=!r,n.dataset.event===(r?.id??``)||(n.dataset.event=r?.id??``,!r))return;let i=()=>e.act({type:`dismissPaper`,eventId:r.id}),o=()=>{u(r.paper),i()};n.replaceChildren(G(`p`,{className:`dateline`},`New paper · ${J(O(r.published))} · ${r.institution}`),G(`p`,{},G(`cite`,{},C[r.paper].title)),G(`p`,{className:`dateline`},C[r.paper].authors),G(`p`,{},r.summary),...s(t,r),...c(t,r),G(`p`,{className:`links`},G(`button`,{type:`button`,onclick:o},`Read summary`),a(r.paper,o),G(`button`,{type:`button`,onclick:i},`Dismiss`)))},paperLink:a,credit:o}}var hh=700,gh=420,_h=3,eg={investigate:`Choose a research direction`,combine:`Design a model architecture`,call:`Make a call`,papers:`Read what others found`},tg={architecture:{label:`Architecture`,sign:`research`,prompt:`Choose a base`},technique:{label:`Technique`,sign:`pencil`,prompt:`Choose a technique`}},ng=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`],rg=`<svg viewBox="0 0 386 126"><path pathLength="1" d="M65 7Q48 66 114 81l-11-16 11 16-18 6"/><path pathLength="1" d="M321 7Q337 66 272 81l11-16-11 16 18 6"/></svg>`,ig=`<svg viewBox="0 0 40 44"><path fill="#ffcf62" d="M15 33c0-7-8-7-7-17 1-15 24-15 24 1 0 8-7 9-7 16z"/><path d="M16 37h8m-6 4h4m-2-9V21m-4-4 4 4 4-4M2 13l2 1m32 0 2-1M7 3l2 3m22 0 2-3"/><path stroke="#fff5c3" d="M13 16q1-5 5-6"/></svg>`;function ag(e){let{host:t}=e,n=W(`#search`),r=[...document.querySelectorAll(`#search nav button`)],i=W(`#search .activity`),a=W(`#found`),o=!1,s=`investigate`,c=null,l=0,u=[],d=new Set,f={architecture:null,technique:null},p=0,m=null,_=0,v=!1,y=({task:e})=>e?e.kind===`discover`||e.kind===`followup`?`call`:e.kind:null;function b(e,n,r){let a=e=>G(`button`,{type:`button`,className:`primary`,disabled:!r,onclick:e},n,K(`next`));if(typeof r==`function`)return G(`footer`,{},a(r));let{task:o}=e;if(o){let t=G(`i`,{className:`bar`},G(`i`));t.firstElementChild.style.transform=`scaleX(${(e.day-o.started)/(o.finishes-o.started)})`;let n=y(e)===s?``:`${al(o)} · `;return G(`footer`,{},G(`p`,{className:`label progress`},K(`clock`),`${n}${Y(o.finishes-e.day)} left · Ready ${M(o.finishes)}`,t))}let c=ht(e);return c?G(`footer`,{},G(`p`,{className:`label`},c)):G(`footer`,{},G(`p`,{className:`label takes`},K(`clock`),Y(7),K(`next`),K(`calendar`),M(e.day+7)),a(()=>r&&function(e){!p&&t.act(e).ok&&(t.sfx.start(`work`),i.classList.add(`settling`),p=window.setTimeout(R,es()?0:gh))}(r)))}let x=(e,...t)=>G(`div`,{className:`empty note`},G(`i`,{className:`object ${e}`}),...t.map(e=>G(`p`,{},e)));function w(e,n,r){let a=Math.ceil(e.length/_h);l=Math.min(l,a-1);let o=(n,o)=>{let s=r&&(n<0?e.slice(0,l*_h):e.slice((l+1)*_h)).some(r);return G(`button`,{type:`button`,className:s?`turn news`:`turn`,ariaLabel:s?`${o}, new ideas`:o,title:s?`${o} · new ideas`:o,disabled:l+n<0||l+n>=a,onclick(){l+=n,c=null,t.sfx.flick(),I(),(i.querySelector(`.turn[aria-label^="${o}"]:enabled`)??i.querySelector(`.turn:enabled`))?.focus()}},K(n<0?`back`:`next`))};return[G(`div`,{className:`notes`},...e.slice(l*_h,(l+1)*_h).map(n)),...a>1?[G(`div`,{className:`pages`},o(-1,`Previous page`),`${l+1} of ${a}`,o(1,`Next page`))]:[]]}function T(e){let t=U(e);return u=[...u.filter(e=>t.includes(e)),...t.filter(e=>!u.includes(e))]}let E=e=>F(e).role,D=(e,t)=>G(`i`,{className:e,innerHTML:t,ariaHidden:`true`}),k=()=>G(`img`,{className:`mystery`,src:`./art/desk/mystery.webp`,alt:`An unknown design`,draggable:!1}),A=()=>G(`i`,{className:`tick`},K(`check`)),j=e=>G(`strong`,{className:`marked`},e);function N(e){for(let t of Object.keys(tg))f[t]=e.find(e=>E(e)===t)??null}let P={investigate:function(e){let n=e.task?.kind===`investigate`?e.task:null,r=T(e);if(!r.length)return[x(`computer`,ga(e)??`You have followed every idea there was. What you build with them is up to you.`),...e.task?[b(e,``,null)]:[]];n?c=n.cardId:c&&!r.includes(c)&&(c=null);let a=!ht(e),o=n=>{let{title:r,question:o,benefit:l}=S[n];return G(`button`,{type:`button`,className:`note`,value:n,disabled:!a,ariaPressed:String(n===c),onclick(){c=n===c?null:n,t.sfx.flick();for(let e of i.querySelectorAll(`button.note`))e.ariaPressed=String(e.value===c);i.querySelector(`footer`).replaceWith(s())}},G(`i`,{className:`clip`}),G(`span`,{className:`sparkles`},K(`star`),K(`star`)),K(`check`),...d.has(n)||!e.noticed.includes(n)?[G(`small`,{},`New`)]:[],G(`img`,{src:`./art/desk/directions/${n}.webp`,alt:``,draggable:!1}),G(`strong`,{},r),G(`span`,{className:`question`},o),G(`em`,{},l))},s=()=>b(e,`Start research`,c?{type:`investigate`,cardId:c}:null),l=et(e);return[...w(r,o,e=>l.includes(e)),s()]},combine:function(n){let r=n.owned.filter(na),a=e=>r.filter(t=>E(t)===e),o=()=>[f.architecture,f.technique].filter(e=>e!==null),s=n.task?.kind===`combine`?n.task:null,c=!!s,l=!c&&h.every(e=>n.owned.includes(e.output)),u=c||l?null:function(){let t=_t(n);if(t)return{title:`Time to wrap up`,text:t,tip:`You can still read papers without spending any days.`,label:`Read papers`,go:()=>L(`papers`)};if(r.some(e=>tr(n,e)))return null;let i={label:`Investigate an idea`,go:()=>L(`investigate`)};return a(`technique`).length?U(n).some(na)?{title:`Time for a new idea`,text:`You’ve tried every pairing you have. Investigate a new technique to find more.`,tip:`Look for a new way to teach a model about language.`,...i}:{title:`Time for a new idea`,text:`You’ve tried every pairing you have. Training can open new research directions.`,tip:ga(n,`design`)??`Try training a different type of model.`,label:`Go to computing desk`,go:e.onCompute}:{title:`A place for new ideas`,text:`Pair a technique with the Transformer to design a new architecture.`,tip:`Look for an idea about predicting or filling in words.`,...i}}();N(s?s.inputs??h.find(e=>e.output===s.output)?.inputs??[]:l||u?[]:o().filter(e=>r.includes(e)));let d=!u&&!l&&!ht(n),p=!d&&!c&&!u&&!l,m=e=>ra(n,e),g=G(`div`,{});function _(e){let t=e??[...o().reverse(),...a(`technique`),...a(`architecture`)].find(e=>!m(e))??r[0],[n,i]=!e&&l?[`Next step`,`Train your new designs at the computing desk.`]:!e&&u?[`Research tip`,u.tip]:[F(t).label,m(t)?`You’ve discovered every design that uses this ${E(t)}.`:F(t).hint];g.replaceChildren(G(`strong`,{},n),G(`p`,{},i))}let v=e=>{let t=f[e],{label:n,sign:r,prompt:i}=tg[e];return G(`button`,{type:`button`,className:`space`,value:e,disabled:!d,ariaLabel:t?d?`Remove ${F(t).label}`:F(t).label:i,onclick:()=>t?M(e,null):function(e){let t=w[e].querySelector(`.tiles`);t.classList.add(`look`),t.addEventListener(`focusout`,()=>t.classList.remove(`look`),{once:!0}),(t.querySelector(`button:not(.solved)`)??t.querySelector(`button`)).focus()}(e)},G(`small`,{},n),G(`span`,{className:t?`card-art`:`gap`},...t?X(F(t)):[K(r)]),G(`strong`,{},t?F(t).label:i))};function y(){let e=o(),{architecture:t,technique:r}=f,i=!c&&e.length===2?gr(n,e):null,a=!!i?.ok&&i.project.kind===`combine`;if(c||a)return{fits:a,nodes:[D(`arrows`,rg),k(),j(c?`Design in progress…`:`Promising design!`)]};if(i&&(i.ok||i.reason===`These cards do not work together.`))return{fits:a,nodes:[j(`Try a different pairing`)]};let[s,l]=p?[`Sketch a new design`,`You can start one when your current work is done.`]:e.length?r?t?[`Already designed`,`${i.reason} Train it at the computing desk.`]:[`Choose a base architecture`,`Which of your designs could this technique build on?`]:[`Choose a technique`,`Which idea could change this architecture?`]:[`Sketch a new design`,`Choose an architecture and a technique from your collection.`];return{fits:a,nodes:[j(s),G(`p`,{},l)]}}let x=()=>b(n,`Start design`,y().fits?{type:`confirm`,ids:o()}:null),S=e=>G(`button`,{type:`button`,className:m(e)?`design-tile solved`:`design-tile`,value:e,disabled:!d,ariaLabel:m(e)?`${F(e).label}, all designs found`:F(e).label,ariaPressed:String(o().includes(e)),onpointerenter:()=>_(e),onfocus:()=>_(e),onpointerleave:()=>_(),onblur:()=>_(),onclick(){M(E(e),f[E(e)]===e?null:e),_(e)}},...X(F(e)),G(`strong`,{},F(e).label),...m(e)?[A()]:[]),C=(e,t)=>G(`div`,{className:`role-group`},G(`h4`,{},t),a(e).length?G(`div`,{className:`tiles`},...a(e).map(S)):G(`div`,{className:`to-come`},k(),G(`p`,{},`Your first technique will appear here.`))),w={architecture:C(`architecture`,`Base architecture`),technique:C(`technique`,`Technique`)},T=G(`div`,{className:`prospect`,ariaLive:`polite`}),O=G(`div`,{className:`page`});if(l){let e=h.length,t=G(`div`,{className:`designs`},...h.map(({output:e})=>G(`div`,{},...X(F(e)),A(),G(`strong`,{},F(e).label.replace(/-(?=\S* )/g,`‑`)))));t.style.setProperty(`--columns`,String(Math.ceil(Math.sqrt(e)))),O.append(j(`All ${ng[e]??e} designs discovered`),t,G(`p`,{},`You’ve explored every design your current research allows.`))}else u?O.append(G(`i`,{className:`object computer`}),j(u.title),G(`p`,{},u.text)):(T.append(...y().nodes),O.append(G(`div`,{className:`pair`},v(`architecture`),G(`b`,{},`+`),v(`technique`)),T));O.classList.add(l?`complete`:u?`first`:`sketch`);function M(e,n){f[e]=n,t.sfx.place(n!==null);let r=O.querySelector(`.space[value='${e}']`),a=r===document.activeElement,o=v(e);n&&o.classList.add(`placed`),r.replaceWith(o),a&&o.focus();for(let t of w[e].querySelectorAll(`.design-tile`))t.ariaPressed=String(t.value===n);T.replaceChildren(...y().nodes),T.classList.add(`new`),i.querySelector(`footer`).replaceWith(x()),_()}return _(),[G(`div`,{className:`pad`},O),G(`div`,{className:p?`own resting`:`own`},w.architecture,w.technique,G(`div`,{className:`design-clue`,ariaLive:`polite`},D(`bulb`,ig),g)),l?b(n,`Go to computing desk`,e.onCompute):u?b(n,u.label,n.task?null:u.go):x()]},call:function(e){let t=ht(e)?null:tn(e),n=ao(e)[0],[r,...i]=e.task?.kind===`followup`?[F(e.task.cardId).label,`Network opens when they are ready for your delivery.`]:t?[`Nobody new to call`,...n?[`${F(n).label} would pay for a better model. Call them from Network.`]:Object.keys(e.contractBest).length?[`You can call past clients from Network when you have a better model.`]:[]]:[`See who answers`,hr(e).length>0?`Word of your model got around. Someone wants to buy it.`:`It could be a new client, funding or a useful contact.`];return[G(`div`,{className:`phone`},G(`i`,{className:`object telephone`}),G(`div`,{className:`note`},G(`strong`,{},r),...t?[G(`p`,{className:`silent`},t)]:[],...i.map(e=>G(`p`,{},e)))),b(e,`Make the call`,t?null:{type:`call`})]},papers:function(t){return[...w(lt(t).reverse(),({paper:n,cardId:r,published:i,summary:a})=>{let o=r!==null&&fi(t,r)&&F(r);return G(`div`,{className:`note paper`},...o?X(o):[G(`i`,{className:`object papers`})],G(`h4`,{},C[n].title),G(`p`,{},a),G(`p`,{className:`date`},J(O(i))),G(`button`,{type:`button`,className:`primary`,ariaLabel:`Read ${C[n].title}`,onclick:()=>e.reader.readPaper(n)},`Read`))}),t.task?b(t,``,null):G(`footer`,{},G(`p`,{className:`label`},`Reading is free and takes no time.`))]}};function ee(){let e=t.state();for(let t of r)t.ariaPressed=String(t.value===s),t.classList.toggle(`news`,t.value===`investigate`&&s!==`investigate`&&et(e).length>0);i.className=`activity ${s}`,i.replaceChildren(G(`h3`,{},eg[s]),...P[s](e))}function I(){let e=t.state(),n=T(e).slice(l*_h,(l+1)*_h),r=s===`investigate`?et(e).filter(e=>n.includes(e)):[];for(let e of r)d.add(e);r.length?t.act({type:`notice`,ids:r}):ee()}function te(e){let n=t.state();s=e,c=null,u=U(n),l=e===`investigate`&&n.task?.kind===`investigate`?Math.floor(u.indexOf(n.task.cardId)/_h):0,I(),es()||i.animate([{opacity:0,transform:`translateY(8px)`},{opacity:1,transform:`none`}],{duration:200,easing:`ease-out`})}function L(e){te(e),r.find(t=>t.value===e).focus()}function R(t=!1){o&&(clearTimeout(p),p=0,o=!1,e.onRefresh(),t&&W(`#research`).focus(),e.onHideMessageLater())}for(let e of r)e.addEventListener(`click`,()=>{p||e.value===s||(t.sfx.flick(),te(e.value))});W(`#search nav`).addEventListener(`keydown`,e=>{let t={ArrowDown:1,ArrowUp:-1}[e.key];if(!t)return;e.preventDefault();let n=r[(r.indexOf(e.target)+t+r.length)%r.length];n.focus(),n.click()});for(let e of[`#search-close`,`#scrim`])W(e).addEventListener(`click`,()=>R());let ne=e=>G(`span`,{className:`card-back ${e}`},K(e));async function z(){if(!m||v||performance.now()-_<hh)return;v=!0;let t=m.grant?null:W(`#dock [data-open="${m.category}"]`);m=null,t&&!es()&&(a.classList.add(`leaving`),await _l(a.querySelector(`.flip`),t).finished,a.classList.remove(`leaving`)),a.close(),v=!1,e.onRefresh(),e.onHideMessageLater()}return a.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),z())}),a.addEventListener(`click`,e=>{let t=e.target.closest(`button`);(!t||t.matches(`.primary`))&&z()}),{open:function(n,r){clearTimeout(p),p=0,o=!0,d=new Set;let i=t.state();N(r?[r]:[]),t.hover(null),e.onHideMessage(),s=n??y(i)??`investigate`,e.onRefresh(),L(s)},close:R,refresh:function(){n.hidden=!o,document.body.classList.toggle(`searching`,o),o?ee():i.replaceChildren()},reveal:function(n,r){let i=t.state(),o=n.reading?.[0],s=o&&C[o.paper],c=i.learned.length===0&&tr(i,n.id),l=G(`button`,{type:`button`,className:`primary`},n.grant?`Continue`:`Add to collection`);m=n,v=!1,_=performance.now(),a.replaceChildren(G(`div`,{className:n.upgrade?`flip glint`:`flip`},G(`div`,{className:`card ${n.category}`},G(`small`,{},K(n.category),`${hc[n.category]} · ${el(n)}`),G(`strong`,{id:`found-title`},n.label),...X(n),G(`span`,{},n.info)),ne(n.category)),G(`div`,{className:`source`},...r?[G(`small`,{},r.title),G(`p`,{},r.text)]:[],...n.grant?[G(`p`,{},G(`b`,{},`You received ${q(n.grant.cash)}.`))]:s?ct(i,o.paper)?[G(`small`,{},`From the paper`),G(`p`,{},G(`cite`,{},s.title),`, ${s.year}`)]:[G(`small`,{},`Ahead of the papers`),G(`p`,{},fh)]:[G(`small`,{},`New ${el(n).toLowerCase()}`)],...n.upgrade?[G(`p`,{className:`active`},K(`check`),`Active in every new run: ${ol(n.upgrade).join(` `).toLowerCase()}`)]:[],...g[n.id]?[G(`p`,{},ro(i,n.id)?`They would pay for a model you have. Deliver it in Network.`:`Deliver a model to them in Network when you have the right one.`)]:[],...c?[G(`p`,{},`It could help design a new architecture.`)]:[],G(`footer`,{},...s?[G(`button`,{type:`button`,onclick:()=>e.reader.readCard(n)},`Read about it`)]:[],l))),a.showModal(),l.focus()},isOpen:()=>o,isRevealing:()=>a.open}}var og=`http://www.w3.org/2000/svg`,sg=60,cg=e=>.97*(1-Math.exp(-4*e));function lg(e,t,n){let r=.66*(1-Math.exp(-8*e));if(t?.kind!==`push`||e<=1)return r;let i=(e-1)/(n-1);return r+(t.overfit?-.4*i**1.5:.1*i)}function ug(e,{setupEnds:t,finishes:n,choice:r},i){let a=(r?.planned??n)-t,o=(n-t)/a,s=(i-t)/a,c=r?274*s/o:226,l=e.querySelectorAll(`circle`);e.querySelectorAll(`polyline`).forEach((e,t)=>{let n=Array.from({length:61},(e,n)=>{let i=s*n/sg,a=t?lg(i,r,o):cg(i),u=r?58-a*54:134-a*143;return n===sg&&l[t]?.setAttribute(`cy`,String(u)),`${(3+c*n/sg).toFixed(1)},${u.toFixed(1)}`});e.setAttribute(`points`,n.join(` `))})}function dg(e,t){let n=W(`#training`),r=W(`#training-progress`),i=document.createElementNS(og,`svg`);i.setAttribute(`viewBox`,`0 0 280 62`),i.setAttribute(`preserveAspectRatio`,`none`),i.setAttribute(`aria-hidden`,`true`);for(let e of[`practice`,`fresh`]){let t=document.createElementNS(og,`polyline`);t.setAttribute(`class`,e),i.append(t)}let a=G(`p`,{className:`dateline`});r.append(a,G(`h3`,{},`Pushing further`),i,G(`p`,{className:`legend`},G(`span`,{className:`practice`},`Practice data`),G(`span`,{},`New data`)),G(`p`,{},`If the new-data line turns down, it’s overfitting.`)),n.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.preventDefault()}),n.addEventListener(`cancel`,e=>e.preventDefault());function o(t,n,...r){return G(`button`,{type:`button`,onclick:()=>function(t){e.act({type:`steer`,choice:t}).ok&&(e.sfx.place(!0),W(`#computing`).focus({preventScroll:!0}))}(t)},G(`strong`,{},n),...r)}function s(e,t,n,r){return o(e,t,G(`b`,{},G(`small`,{},`Index `),String(n.score)),G(`span`,{},r))}function c({score:e,finishes:t,risk:n,overfit:r,blocked:i},a){if(i){let e=o(`push`,`Push further`,G(`span`,{},i));return e.disabled=!0,e}let s=(e,t,n)=>G(`span`,{className:n},e,G(`b`,{},`Index ${t}`));return o(`push`,`Push further`,G(`span`,{},`${M(t)} · ${Y(t-a)}`),s(`${100-n}% chance of improving`,e,`improve`),s(`${n}% chance of overfitting`,r.score,`risk`))}function l(e,{stop:t,finish:n,push:r}){let i=[s(`stop`,`Stop early`,t,`Tomorrow · ${M(t.finishes)}`),s(`finish`,`Finish as planned`,n,`${M(n.finishes)} · ${Y(n.finishes-e.day)} left`),c(r,e.day)],a=ae(e);if(a){let e=O(a.date);if(e>=t.finishes&&e<(r.blocked?n.finishes:r.finishes)){let t=G(`p`,{className:`release`},`${M(e)} · ${a.lab} release`);i.splice(e<n.finishes?1:2,0,t)}}return i}return{openIfNeeded:function(){let t=e.state(),r=er(t);if(!t.job||!r)return!1;let{model:i}=t.job;W(`#training header`).replaceChildren(pl(i),G(`div`,{},G(`small`,{},`Training log · ${J(t.day)}`),G(`h3`,{},i))),ug(n.querySelector(`svg`),t.job,t.day),W(`#training-note`).textContent=r.push.score<=r.finish.score?`This dataset has reached its limit. Training longer won’t improve the model’s Index.`:`The model keeps improving on its practice data, but progress on new data has slowed.`;let a=b[t.prizeWins.length];return W(`#training .target`).replaceChildren(...a?[G(`img`,{src:`./art/standings/trophy.webp`,alt:``}),`Next prize at ${a.score} Index`]:[]),W(`#training .outcomes`).replaceChildren(...l(t,r)),n.showModal(),!0},refreshProgress:function(){let o=e.state();n.open&&!er(o)&&(n.close(),t());let s=o.job;r.hidden=o.phase!==`running`||s?.choice?.kind!==`push`,!r.hidden&&s&&(a.textContent=`Training · ${s.model}`,ug(i,s,o.day))},isOpen:()=>n.open}}var fg=`Dataset ceiling reached`;function pg(e){let{host:t}=e,n=W(`#bench`),r=W(`#bench .slots`),i=W(`#bench .preview`),a=W(`#bench-start`),o=W(`#bench-details`),s=W(`#change-dataset`),c=[...document.querySelectorAll(`#bench .ways button`)],l=`train`,u={train:[],improve:[]},d=!1;function f(e){let t=gr(e,u[l]);return t.ok?t.project.kind===`train`||t.project.kind===`adapt`?{project:t.project}:{reason:nr}:t}let p=()=>u[l].find(e=>e in _),m=({score:e})=>e===_[p()??``]?.ceiling;function h(e){if(!m(e))return[];let{model:t,ceiling:n}=_[p()],r=Object.values(_).some(e=>e.model===t&&e.ceiling>n);return[G(`h4`,{},fg),G(`p`,{},`This dataset supports a maximum Singularity Index of ${n}.${r?` A richer dataset could take your model further.`:``}`)]}function g(e,{key:t}){let n=z(e),r=re(e);return n.includes(t)||n.length<r?[]:[G(`p`,{className:`room`},`Your ${r} model slots are full. You will choose a model to archive.`)]}function v(e,t){let n=t.finishes>k?[G(`p`,{className:`blocker`},`This would finish after the final review.`)]:[];if(t.kind===`adapt`)return[G(`h3`,{},H(t.key)+` `+t.model),G(`p`,{},`This makes a copy and uses up no cards. Your bill stays the same.`),...g(e,t),eu([[`PC time`,`${Y(t.finishes-e.day)}, until ${J(t.finishes)}`]]),tu([[`Singularity Index`,String(t.score)],...fe(t.key)?[[`Client pay`,`+${gc}`]]:[]]),...n];let{key:r,model:i,setupEnds:a,finishes:o,score:s,risk:c}=t,l=e.results[r],u=sn(e,r.split(`+`)),d=pn(e);return[G(`h3`,{},i),...gn(e)?[G(`p`,{title:`The risk only counts if you push the run further`},`${c}% overfitting risk`)]:[],...l?[G(`p`,{},e.archived.includes(r)?`This brings back ${l.name}, with an Index of at least ${l.score}.`:`These cards made a ${l.score} last time.`)]:[],...g(e,t),eu([[`Setup`,`${Y(a-e.day)}, until ${M(a)}`],[`Training`,`${Y(o-a)}, until ${J(o)}`]]),...d.length?[G(`h4`,{},`Lab upgrades in this run`),eu(d.map(e=>[e.label,ol(e.upgrade).join(` `)]))]:[],...h(t),...function(e,t){let n=rl(e,t);return n?[G(`p`,{className:oe(e,t).days<0?`lead behind`:`lead`},`Finishes ${n}`)]:[]}(e,o),tu([[`Singularity Index`,String(s)],...u>sn(e)?[[`Bill rises to`,q(u)]]:[]]),...u>sn(e)?[G(`p`,{},r.split(`+`).some(e=>F(e).cloud)?`Cloud hardware raises the bill only for months you train on it.`:`It stays that high from now on.`)]:[],...n]}function y(){l=`train`,u={train:[],improve:[]},d=!1}function b(t=!1){d&&(y(),e.onRefresh(),t&&W(`#computing`).focus(),e.onHideMessageLater())}function x(n){let r=da(t.state(),l,u,n);if(!r)return;({job:l,picks:u}=r);let i=u[l].includes(n);t.sfx.place(i),i&&(e.onHideMessage(),d=!0),e.onRefresh()}let S=(t,n=!1)=>G(`button`,{type:`button`,className:`slot empty`,disabled:n,ariaLabel:ru(t),onclick:()=>e.onChoose(t)},G(`span`,{},`+`),G(`strong`,{},t));function C(e,t,n){let r=u[l];if(l===`improve`){let n=r.find(V),[i,a]=[`knowledge-distillation`,`transfer-learning`].map(t=>e.owned.includes(t));return[n?`Improve ${e.results[ue(n)].name}`:`Improve a model`,t===`These cards do not work together.`?z(e).length?r.includes(`transfer-learning`)?`Choose an original model to fine-tune. Clients pay ${gc} more for it.`:r.includes(`knowledge-distillation`)?`Choose an original model to distill for small devices.`:i&&a?`Distill a model for small devices, or fine-tune it so clients pay ${gc} more.`:i?`Distill a model to run on small devices.`:`Fine-tune a model so clients pay ${gc} more.`:`Train a model first.`:t]}return[`Train a new model`,t===`You already trained these cards.`?`${t} Swap one to make a new model.`:t===`These cards do not work together.`?eo(e)?`You trained everything your cards can make. Find a new design, or buy hardware or data in the Toolkit.`:eo(e,r)?`You already trained everything ${r.length===1?`this card`:`these cards`} can make. Try another one.`:r.length?n?r.length===1?F(r[0]).hint:`These cards do not work together. Try another one.`:`Fill the empty spaces.`:`Choose an architecture, hardware and a dataset.`:t]}for(let n of c)n.addEventListener(`click`,()=>{l=n.value,t.sfx.flick(),e.onRefresh()});return a.addEventListener(`click`,()=>{let e=f(t.state());if(`reason`in e)return;let n=t.act({type:`confirm`,ids:u[l]});if(!n.ok)return i.replaceChildren(G(`p`,{},n.reason));t.sfx.start(e.project.kind===`train`?`train`:`work`),b()}),s.addEventListener(`click`,e.onOpenDatasets),W(`#bench-close`).addEventListener(`click`,()=>b(!0)),{open:function(){let n=t.state();y(),n.phase===`opening`&&(u.train=[...n.owned]),d=!0,t.hover(null),e.onHideMessage(),e.onRefresh(),W(`#bench-close`).focus()},close:b,refresh:function(){if(n.hidden=!d,document.body.classList.toggle(`building`,d),!d)return;let h=t.state(),g=mt(h);for(let e of c)e.ariaPressed=String(e.value===l),e.hidden=e.value===`improve`&&!ia(h);if(n.classList.toggle(`busy`,g!==null),s.hidden=h.phase!==`opening`,a.hidden=o.hidden=!0,g){r.replaceChildren(...ta[l].map(e=>S(e,!0))),i.replaceChildren(G(`h3`,{},L(h)?`The PC is busy`:`You are busy`),G(`p`,{},L(h)?`It is training until ${M(h.job.finishes)}.`:g),...L(h)&&!h.task?[G(`p`,{},`You can still do research or make calls at the research desk.`)]:[]);return}let y=u[l],b=f(h),w=l===`train`?to(h,y):no(h,y),T=l===`improve`?w.roles:ta.train,E=[...r.children].indexOf(document.activeElement);if(r.replaceChildren(...ta[l].flatMap(e=>{let t=y.find(t=>oa(h,l,t)===e);return t?[iu(h,t,()=>x(t))]:T.includes(e)?[S(e)]:[]})),E!==-1&&(r.children[E]??W(`#bench-close`)).focus(),`reason`in b){let[e,t]=C(h,b.reason,w.roles.length===0);i.replaceChildren(G(`h3`,{},e),G(`p`,{},t));return}let{project:D}=b,O=[G(`h3`,{},D.kind===`adapt`?H(D.key)+` `+D.model:D.model),G(`p`,{className:`duration`},Y(D.finishes-h.day))];D.finishes>k&&O.push(G(`p`,{className:`warning`},`After final review`)),O.push(G(`p`,{},`★ ${D.score}`)),D.kind===`adapt`&&fe(D.key)&&O.push(G(`p`,{className:`upgrades`},`+${gc} client pay`));let A=D.kind===`train`?sn(h,y):0,j=function(e,t){let n=p(),r=n?dn(e,n):0;return n&&t>sn(e)&&r>=_[n].ceiling?`Already at ${r} on this dataset. This run raises your bill to ${q(t)}.`:null}(h,A);(j||m(D))&&O.push(G(`p`,{className:`limit`},j??fg));let N=D.kind===`train`?pn(h):[];N.length&&O.push(G(`p`,{className:`upgrades`,title:N.map(e=>`${e.label}: ${ol(e.upgrade).join(` `)}`).join(`
`)},`✓ ${N.length} lab upgrade${N.length===1?``:`s`}`)),A>sn(h)&&!j&&O.push(G(`p`,{className:`warning`},`Bill rises to ${q(A)}`)),i.replaceChildren(...O),o.hidden=a.hidden=!1,o.onclick=()=>e.onDetails(v(h,D)),a.textContent=D.kind===`train`?`Train`:y.includes(`knowledge-distillation`)?`Distill`:`Fine-tune`},reset:y,pick:x,place:function(e){x(e),(a.hidden?r.querySelector(`.empty`)??W(`#bench-close`):a).focus()},job:()=>l,picked:()=>u[l],isOpen:()=>d}}var mg={menu:{id:`#soundtrack-menu`,title:`June 2017`,gain:.64},play:{id:`#soundtrack-play`,title:`Warm Rhodes Loop`,gain:.45}},hg=700,gg=.72,_g=45,e_=250,t_=`singularity-tycoon`,n_=`${t_}-unreadable`,r_=(e,t)=>_r(e,crypto.getRandomValues(new Uint32Array(1))[0],t),Q=r_(d[0]),i_=function(){let e={menu:document.querySelector(mg.menu.id),play:document.querySelector(mg.play.id)},t=document.querySelector(`#music`),n=`menu`,r=ho(`music-volume`),i=po(`music`)!==`off`,a=!1,o=0,s=e=>mg[e].gain*r,c=()=>e[n];e.menu.volume=s(`menu`),e.play.volume=s(`play`);function l(){o&&=(cancelAnimationFrame(o),0)}function u(){let e=!c().paused,r=mg[n].title;t.ariaPressed=String(e),t.title=e?`Mute music · ${r}`:`Play music · ${r}`}function d(e){e.play().catch(()=>{!document.hidden&&e.paused&&u()})}function f(){if(!i||document.hidden)return;a=!0;let e=c();e.paused&&(l(),e.volume=s(n),d(e))}function p(t){i=t,l(),t?(e[n===`menu`?`play`:`menu`].pause(),f()):(e.menu.pause(),e.play.pause()),mo(`music`,t?`on`:`off`),u()}for(let t of Object.values(e))t.addEventListener(`playing`,u),t.addEventListener(`pause`,u);t.addEventListener(`click`,()=>{p(c().paused)});let m=new AbortController;for(let e of[`click`,`keydown`])document.addEventListener(e,f,{signal:m.signal});for(let t of Object.values(e))t.addEventListener(`playing`,()=>m.abort(),{once:!0});return document.addEventListener(`visibilitychange`,()=>{l(),document.hidden?(e.menu.pause(),e.play.pause()):a&&f()}),u(),{start:f,setMode:function(t){if(t===n){a&&f();return}let r=n,c=e[r],p=e[t];if(n=t,l(),!i||document.hidden||!a){c.pause(),p.volume=s(t),u();return}let m=c.paused?0:c.volume,h=s(t);p.volume=0,d(p),u();let g=performance.now(),_=e=>{let t=Math.max(0,Math.min(1,(e-g)/hg));c.paused||(c.volume=m*(1-t)),p.volume=h*t,t<1?o=requestAnimationFrame(_):(o=0,c.pause(),c.volume=s(r))};o=requestAnimationFrame(_)},volume:()=>i?r:0,setVolume(t){t>0&&(r=t,l(),e.menu.volume=s(`menu`),e.play.volume=s(`play`),mo(`music-volume`,String(r))),p(t>0)}}}(),$=function(e){let t=()=>m.isOpen()||f.isOpen()||p.isOpen()||u.isOpen()||l.isOpen()||h.isOpen()||v.isRevealing()||g.isOpen(),n=()=>t()||_.isOpen()||v.isOpen(),r=null;function i(){let t=e.state();h.open(`business`,r??io(t)??ao(t)[0]),r=null}function a(){r=null,_.reset()}function o(t,n){let r=m.isOpen();a(),r&&m.closeStart();let i=e.start(t,n);return b.hideMessage(),b.hideMessageLater(),()=>{i(),r&&m.openStart()}}function s(){b.refreshPace(),b.refreshSign()}function c(){b.refreshPace(),b.refreshSign(),b.hideMessageLater()}let l=mh({state:e.state,act:e.act,onOpen:s,onClose:c}),u=mp({host:e,onOpen:s,onClose:c,onOpenCollection:()=>h.open(),onOpenNetwork:i,onStartNewGame:function(e,t){let n=_.isOpen();o(e,t),n?_.open():W(`#computing`).focus()}}),f=ch({host:e,dialogs:u,reader:l,onNamed:function(e,t){let n=o(d[0],e);u.openDatasets(e,()=>{n(),t()})}}),p=_m({host:e,onReview:u.openReview,onOpenStart:()=>m.openStart(),onClose:c,onNewGame:()=>f.open(()=>p.open(!0))}),m=lh({host:e,dialogs:u,reader:l,onResume:e.resume,onNewGame:e.newGame}),h=pd({state:e.state,reader:l,picked:()=>_.picked(),onPick:e=>_.pick(e),onChoose:e=>_.place(e),job:()=>_.job(),onCombine(e){_.close(),v.open(`combine`,e)},onDeliver(t){return e.act({type:`confirm`,ids:t}).ok?(e.sfx.cash(),b.hideMessage(),!0):!1},onCall(t){return e.act({type:`followup`,cardId:t}).ok?(y(),e.sfx.start(`work`),!0):!1},onBuy(t){return e.act({type:`buy`,cardId:t}).ok?(e.sfx.cash(),!0):!1},onNotice:t=>e.act({type:`notice`,ids:t}),onClose(){c(),B(e.state())&&x()}});for(let t of document.querySelectorAll(`#dock [data-open]`))t.addEventListener(`click`,()=>{e.sfx.flick(),t.dataset.open===`business`?i():h.open(t.dataset.open)});let g=dg(e,c),_=pg({host:e,onChoose:e=>h.choose(e),onDetails:e=>u.open(`Project details`,e),onOpenDatasets:()=>u.openDatasets(),onRefresh:x,onHideMessage:()=>b.hideMessage(),onHideMessageLater:()=>b.hideMessageLater()}),v=ag({host:e,reader:l,onCompute(){v.close(),_.open()},onRefresh:x,onHideMessage:()=>b.hideMessage(),onHideMessageLater:()=>b.hideMessageLater()});function y(e=!1){_.close(e),v.close(e)}let b=eh({host:e,picked:_.picked,isBlocking:n,isModalOpen:t,openBench:()=>_.open(),openResearchDesk:v.open,closeDesks:y,reveal:v.reveal,openSingularity:u.openSingularity,openStandings:u.openStandings,openMenu(){y(),m.openMenu()},openEnding:p.open});function x(){let t=e.state(),a=_.isOpen()||v.isOpen();g.refreshProgress(),b.refresh(t),_.refresh(),v.refresh();for(let e of[`#room`,`#clock`])W(e).inert=a;W(`#dock`).inert=v.isOpen(),l.refreshPaper(),n()||I(t)||(t.naming?u.openNaming():B(t)?u.openArchive():g.openIfNeeded()?s():r&&!li(t)&&i())}return{refresh:x,announce(e){b.announce(e);for(let t of e)t.type===`clientReady`&&(r=t.cardId)},say:b.say,openStart:m.openStart,resume(){a(),m.closeStart(),x(),I(e.state())?p.open(!0):b.say(`Your run is loaded and paused. Press play when you are ready.`)},openNewGame:()=>f.open(),openUnreadable:u.openUnreadable,showUnsaved:b.showUnsaved,openDesk:b.openDesk,openNetwork(){n()||i()},isBlocking:n,highlight:b.highlight}}({state:()=>Q,act(e){let t=ni(Q,e);return t.ok&&(e.type===`togglePause`&&!Q.paused&&(i_.setMode(`play`),i_.start()),c_(),l_()),t},start(e,t){let n=Q,r=e=>{Q=e,c_(),a_.settle()};return i_.setMode(`play`),i_.start(),r(r_(e,t)),()=>r(n)},savedRun:d_,resume(){(Q=d_()??Q).phase===`running`&&(Q.paused=!0),i_.setMode(`play`),i_.start(),$.resume(),c_()},newGame(){i_.setMode(`menu`),i_.start();let{text:e,run:t}=u_();if(e===null||t)return $.openNewGame();$.openUnreadable(()=>{try{localStorage.setItem(n_,e)}catch{$.showUnsaved(!0)}$.openNewGame()})},hover:e=>a_.hover(e),sfx:function(){let e=document.querySelector(`#sfx`),t=ho(`sfx-volume`),n=po(`sfx`)!==`off`,r=null,i=null,a=null,o=null,s=0;function c(){e.ariaPressed=String(n),e.title=n?`Mute sound effects`:`Enable sound effects`}function l(){if(!n||document.hidden||typeof AudioContext>`u`)return null;if(!r){r=new AudioContext,i=r.createGain(),i.gain.value=gg*t;let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=3200,e.Q.value=.6,e.connect(i),i.connect(r.destination),a=e;let n=Math.floor(+r.sampleRate);o=r.createBuffer(1,n,r.sampleRate);let s=o.getChannelData(0),c=0,l=0,u=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;c=.997*c+t*.029,l=.985*l+t*.032,u=.95*u+t*.048,s[e]=(c+l+u+t*.18)*1.4}}return r.state===`suspended`&&r.resume().catch(()=>{}),r}function u(e,t,n,r,i,o=`sine`,s,c){let l=e.createOscillator(),u=e.createGain();if(l.type=o,l.frequency.setValueAtTime(n,t),s!==void 0&&l.frequency.exponentialRampToValueAtTime(s,t+r),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(i,t+Math.min(.009,r*.25)),u.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(u),c!==void 0){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=c,u.connect(t),t.connect(a)}else u.connect(a);l.start(t),l.stop(t+r+.02)}function d(e,t,n,r,i,s){let c=e.createBufferSource();c.buffer=o;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.setValueAtTime(i,t),l.Q.value=s;let u=e.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(r,t+Math.min(.005,n*.25)),u.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l),l.connect(u),u.connect(a);let d=Math.max(0,o.duration-n-.03);c.start(t,Math.random()*d,n+.02)}function f(){let e=performance.now();if(e-s<_g)return;s=e;let t=l();if(!t)return;let n=t.currentTime,r=.94+Math.random()*.12;d(t,n,.044,.22,1850*r,1.5),u(t,n,280*r,.028,.05,`sine`,195*r)}function p(e,t=!1){n=e,c(),e&&t&&f(),mo(`sfx`,e?`on`:`off`)}e.addEventListener(`click`,()=>p(!n,!0));let m=()=>{l()};return window.addEventListener(`pointerdown`,m,{once:!0,passive:!0}),window.addEventListener(`keydown`,m,{once:!0,passive:!0}),c(),{flick:f,place:function(e=!0){let t=l();if(!t)return;let n=t.currentTime;e?(u(t,n,215,.055,.25,`triangle`,115),d(t,n,.038,.3,1380,1.3),u(t,n+.012,520,.045,.07,`sine`,640)):(u(t,n,165,.05,.18,`triangle`,102),d(t,n,.032,.2,960,1.4))},start:function(e=`train`){let t=l();if(!t)return;let n=t.currentTime;for(let e=0;e<3;e++){let r=n+e*.054;d(t,r,.02,.22,1550+e*200,2.2),u(t,r,330+e*40,.026,.08,`triangle`,185)}e===`train`&&(u(t,n+.08,110,.36,.11,`triangle`,146.8,320),d(t,n+.08,.28,.085,480,.8))},chime:function(){let e=l();if(!e)return;let t=e.currentTime;u(e,t,698.46,.32,.17,`sine`),u(e,t,349.23,.28,.06,`triangle`,void 0,900),u(e,t+.095,880,.46,.19,`sine`),u(e,t+.095,440,.38,.055,`triangle`,void 0,1100),u(e,t+.19,1046.5,.52,.09,`sine`)},cash:function(){let e=l();if(!e)return;let t=e.currentTime;d(e,t,.018,.14,2400,2.5),u(e,t,1046.5,.14,.14,`sine`),u(e,t,1567.98,.11,.04,`sine`),u(e,t+.065,1318.51,.24,.16,`sine`),u(e,t+.065,1975.53,.18,.035,`sine`)},bill:function(){let e=l();if(!e)return;let t=e.currentTime;u(e,t,165,.19,.26,`sine`,96),u(e,t+.04,123,.22,.12,`triangle`,82,420),d(e,t,.05,.14,520,1.1)},prize:function(){let e=l();if(!e)return;let t=e.currentTime,n=[349.23,440,523.25,659.25,783.99,1046.5];n.forEach((r,i)=>{let a=t+i*.058;u(e,a,r,.75+i*.06,i===n.length-1?.16:.13,`sine`),u(e,a,r*.5,.5,.045,`triangle`,void 0,1400)})},volume:()=>n?t:0,setVolume(e){e>0&&(t=e,i&&(i.gain.value=gg*t),mo(`sfx-volume`,String(t))),p(e>0)}}}(),music:i_}),a_=function(e,t){let n=e.querySelector(`#researcher`),r=e.querySelector(`#thought`),i=[...e.querySelectorAll(`.area`)],a=[...e.querySelectorAll(`image[data-hardware]`)],o=`idle`,{x:s,y:c}=is[o],l=0,u=0,d=null,f=0,p;function m(e,t=!1){p!==e&&(p=e,n.dataset.pose=p,p!==`typing`&&p!==`tap`&&n.style.setProperty(`--cell`,`${rs.indexOf(p)/(rs.length-1)*100}%`)),n.style.transform=`translate(calc(${s} * var(--px)), calc(${c} * var(--px)))${t?` scaleX(-1)`:``}`}m(is[o].pose);function h(e){for(let t of i)t.classList.toggle(`hovered`,t.dataset.desk===e);t.hover(e)}for(let e of i){let n=e.dataset.desk;e.addEventListener(`pointerenter`,()=>h(n)),e.addEventListener(`pointerleave`,()=>h(null)),e.addEventListener(`click`,()=>t.select(n))}return r.addEventListener(`click`,()=>d?.open()),{hover:h,show(t,n,i,s){(o!==t||d?.text!==s?.text)&&(f=0),o!==t&&(u=0),d=s,s&&(r.textContent=s.text),o=t,e.dataset.spot=t;for(let e of a)e.classList.toggle(`installed`,i.includes(e.dataset.hardware));e.classList.toggle(`computing`,n!==null),n!==null&&e.style.setProperty(`--progress`,String(n))},settle(){({x:s,y:c}=is[o]),m(is[o].pose)},frame(e,t){let n=is[o],i=n.x-s,a=n.y-c,h=Math.hypot(i,a);if(t&&h===0&&(f+=e),r.hidden=!d||h>0||f<ss[0]||f>=ss[1],h===0){t&&(u+=e);let r=es()?n.pose:cs(o,u);r!==p&&m(r);return}let g=es()?h:as*e/1e3;if(g>=h){({x:s,y:c}=n),m(n.pose);return}s+=i/h*g,c+=a/h*g,l+=g;let _=Math.floor(l/os)%2?`side`:`walk`;m(_,_===`side`?i<0:i>0)}}}(document.querySelector(`#room`),{select:$.openDesk,hover:$.highlight}),o_=({job:e,day:t})=>e?Math.max(0,(t-e.setupEnds)/(e.finishes-e.setupEnds)):null,s_={train:{text:`The PC is free…`,open:()=>$.openDesk(`computing`)},sell:{text:`A client would pay for a model…`,open:()=>$.openNetwork()},followup:{text:`I could call a client back…`,open:()=>$.openNetwork()},investigate:{text:`I could look into an idea…`,open:()=>$.openDesk(`research`,`investigate`)},call:{text:`I could make some calls…`,open:()=>$.openDesk(`research`,`call`)},combine:{text:`I could design a new architecture…`,open:()=>$.openDesk(`research`,`combine`)}};function c_(){var e;$.refresh();let t=uo(Q);a_.show((e=Q,te(e)?`computing`:e.task?`research`:`idle`),o_(Q),Q.owned,t&&s_[t])}function l_(){if(Q.phase!==`opening`)try{localStorage.setItem(t_,us(Q)),$.showUnsaved(!1)}catch{$.showUnsaved(!0)}}function u_(){try{let e=localStorage.getItem(t_);return{text:e,run:e===null?null:ds(e)}}catch{return $.showUnsaved(!0),{text:null,run:null}}}function d_(){return Q.phase===`opening`?u_().run:Q}var f_=performance.now();function p_(e){if(requestAnimationFrame(p_),document.hidden)return;let t=Math.min(Math.max(e-f_,0),e_);f_=e;let n=$.isBlocking();if(!n){let e=Q.day,n=ui(Q,t*Q.speed);Q.day!==e&&($.announce(n),c_(),l_())}a_.frame(t,!n&&!Q.paused&&!I(Q)&&!li(Q))}document.addEventListener(`visibilitychange`,()=>{f_=performance.now(),document.hidden&&l_()}),Q=u_().run??Q,$.openStart(),c_(),a_.settle(),addEventListener(`load`,function(){for(let n of`cards/adam.webp,cards/archive-contract.webp,cards/bert-encoder.webp,cards/bilingual.webp,cards/books.webp,cards/causal-pretraining.webp,cards/cloud-gpu.webp,cards/cloud-tpu.webp,cards/consumer-gpu.webp,cards/copywriting-contract.webp,cards/decoder-scaling.webp,cards/dropout.webp,cards/dual-gpu.webp,cards/external-drive.webp,cards/forum-posts.webp,cards/friends-and-family.webp,cards/gpt-decoder.webp,cards/gpt2-decoder.webp,cards/home-server.webp,cards/incubator-grant.webp,cards/knowledge-distillation.webp,cards/local-hardware-contact.webp,cards/localization-contract.webp,cards/masked-pretraining.webp,cards/mixed-precision.webp,cards/multilingual-corpus.webp,cards/on-device-contract.webp,cards/optimized-transformer.webp,cards/regularized-transformer.webp,cards/research-grant.webp,cards/review-contract.webp,cards/reviews.webp,cards/subword-tokenization.webp,cards/t5-encoder-decoder.webp,cards/text-to-text-pretraining.webp,cards/tpu-pod.webp,cards/transfer-learning.webp,cards/transformer.webp,cards/translation-contract.webp,cards/tuned-transformer.webp,cards/web-text.webp,cards/wiki-news.webp,character/keystroke.webp,character/researcher.webp,character/typing.webp,collection/cabinet.webp,collection/corkboard.webp,collection/disk-sentiment.webp,collection/disk-text.webp,collection/disk-translation.webp,collection/dock.webp,collection/inspector.webp,collection/notebook.webp,collection/paper.webp,collection/pins.webp,collection/polaroid.webp,collection/toolkit.webp,desk/card-back.webp,desk/clip.webp,desk/desk.webp,desk/laptop.webp,desk/mystery.webp,desk/notebook.webp,desk/paper-label.webp,desk/papers.webp,desk/sketchbook.webp,desk/telephone.webp,ending/frame.webp,ending/paper.webp,ending/stretch.webp,intro/coins.webp,intro/june-2017.webp,intro/river.webp,room/bedroom.webp,room/dual-gpu.webp,room/external-drive.webp,room/home-server.webp,singularity/mist.webp,singularity/mountain.webp,singularity/reliable-specialist.webp,standings/frame.webp,standings/googol.webp,standings/openmind.webp,standings/trophy.webp,standings/you.webp,training/panel.webp,desk/directions/adam.webp,desk/directions/causal-pretraining.webp,desk/directions/decoder-scaling.webp,desk/directions/dropout.webp,desk/directions/knowledge-distillation.webp,desk/directions/masked-pretraining.webp,desk/directions/mixed-precision.webp,desk/directions/subword-tokenization.webp,desk/directions/text-to-text-pretraining.webp,desk/directions/transfer-learning.webp`.split(`,`)){let r=new Image,i=`./art/${n}`;r.fetchPriority=`low`,r.onerror=()=>setTimeout(()=>{r.src=i},e),r.src=i,t.push(r)}},{once:!0}),requestAnimationFrame(p_);